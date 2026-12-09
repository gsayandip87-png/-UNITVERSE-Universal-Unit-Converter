import { useCallback, useState } from 'react';
import { AboutPanel } from './components/AboutPanel';
import { ConfirmationModal } from './components/ConfirmationModal';
import { ConversionCard } from './components/ConversionCard';
import { Dashboard } from './components/Dashboard';
import { FavouritePanel } from './components/FavouritePanel';
import { HistoryPanel } from './components/HistoryPanel';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastNotification } from './components/ToastNotification';
import { UnitComparisonTable } from './components/UnitComparisonTable';
import { formatInputNumber } from './engine/resultFormatter';
import { getCategory } from './engine/unitRegistry';
import { useConverter } from './hooks/useConverter';
import { useFavourites } from './hooks/useFavourites';
import { useHistory } from './hooks/useHistory';
import { useTheme } from './hooks/useTheme';
import type { HistoryEntry } from './types/conversion';
import type { FavouriteEntry } from './types/favourite';
import type { AppView, ToastMessage, ToastVariant } from './types/settings';
import type { CategoryId, PrecisionMode } from './types/unit';
import { copyTextToClipboard } from './utils/numberFormatter';
import { createUniqueId } from './utils/uniqueId';

type PendingConfirmAction =
  | 'clearHistory'
  | 'clearFavourites'
  | 'resetPreferences'
  | 'clearAllData'
  | null;

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [pendingAction, setPendingAction] = useState<PendingConfirmAction>(null);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = 'success') => {
    const id = createUniqueId('toast');
    setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const handleStorageError = useCallback(
    (errorMsg: string) => {
      showToast(errorMsg, 'error');
    },
    [showToast]
  );

  const { theme, precision, toggleTheme, setPrecision, resetPreferences } =
    useTheme(handleStorageError);

  const { history, recordConversion, deleteHistoryItem, clearHistory } =
    useHistory(handleStorageError);

  const {
    favourites,
    findFavouriteByPair,
    addFavourite,
    removeFavourite,
    renameFavourite,
    clearFavourites,
  } = useFavourites(handleStorageError);

  const converter = useConverter({
    precision,
    onRecordHistory: recordConversion,
  });

  const activeFavourite = findFavouriteByPair(
    converter.categoryId,
    converter.fromUnit.id,
    converter.toUnit.id
  );

  const handleCopyText = useCallback(
    async (text: string, successLabel: string) => {
      const ok = await copyTextToClipboard(text);
      if (ok) {
        showToast(successLabel, 'success');
      } else {
        showToast('Clipboard access denied. Please copy manually.', 'error');
      }
    },
    [showToast]
  );

  const handleToggleFavourite = useCallback(() => {
    if (activeFavourite) {
      const removed = removeFavourite(activeFavourite.id);
      if (removed) {
        showToast('Removed from favourites', 'info');
      }
    } else {
      const added = addFavourite(
        converter.categoryId,
        converter.fromUnit.id,
        converter.toUnit.id
      );
      if (added) {
        showToast(`Saved "${added.label}" to favourites`, 'success');
      }
    }
  }, [
    activeFavourite,
    addFavourite,
    converter.categoryId,
    converter.fromUnit.id,
    converter.toUnit.id,
    removeFavourite,
    showToast,
  ]);

  const handleSelectCategory = useCallback(
    (categoryId: CategoryId) => {
      converter.selectCategory(categoryId);
      setActiveView('converter');
    },
    [converter]
  );

  const handleLoadPreset = useCallback(
    (categoryId: CategoryId, fromUnitId: string, toUnitId: string, inputValue: string) => {
      converter.selectCategory(categoryId);
      converter.setFromUnitId(fromUnitId);
      converter.setToUnitId(toUnitId);
      converter.setRawInput(inputValue);
      setActiveView('converter');
    },
    [converter]
  );

  const handleReuseHistory = useCallback(
    (entry: HistoryEntry) => {
      converter.loadFromHistory(entry);
      setActiveView('converter');
      showToast('Conversion restored from history', 'info');
    },
    [converter, showToast]
  );

  const handleCopyHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      const expr = `${formatInputNumber(entry.inputValue)} ${entry.fromUnitName} = ${entry.formattedResult} ${entry.toUnitName}`;
      handleCopyText(expr, 'Conversion copied from history');
    },
    [handleCopyText]
  );

  const handleDeleteHistoryItem = useCallback(
    (id: string) => {
      if (deleteHistoryItem(id)) {
        showToast('History entry deleted', 'info');
      }
    },
    [deleteHistoryItem, showToast]
  );

  const handleQuickConvertFavourite = useCallback(
    (fav: FavouriteEntry) => {
      converter.loadFromFavourite(fav);
      setActiveView('converter');
      showToast(`Loaded "${fav.label}"`, 'info');
    },
    [converter, showToast]
  );

  const handleAddFavouriteFromPanel = useCallback(
    (categoryId: CategoryId, fromUnitId: string, toUnitId: string, label?: string) => {
      const existing = findFavouriteByPair(categoryId, fromUnitId, toUnitId);
      if (existing) {
        showToast('This unit pair is already in your favourites', 'info');
        return existing;
      }
      const created = addFavourite(categoryId, fromUnitId, toUnitId, label);
      if (created) {
        showToast(`Saved "${created.label}" to favourites`, 'success');
      }
      return created;
    },
    [addFavourite, findFavouriteByPair, showToast]
  );

  const handleRenameFavourite = useCallback(
    (id: string, newLabel: string) => {
      const ok = renameFavourite(id, newLabel);
      if (ok) {
        showToast('Favourite renamed', 'success');
      }
      return ok;
    },
    [renameFavourite, showToast]
  );

  const handleRemoveFavourite = useCallback(
    (id: string) => {
      if (removeFavourite(id)) {
        showToast('Favourite removed', 'info');
      }
    },
    [removeFavourite, showToast]
  );

  const handlePrecisionChange = useCallback(
    (nextPrecision: PrecisionMode) => {
      if (setPrecision(nextPrecision)) {
        showToast(
          nextPrecision === 'auto'
            ? 'Precision set to automatic'
            : `Precision set to ${nextPrecision} decimal places`,
          'info'
        );
      }
    },
    [setPrecision, showToast]
  );

  const handleConfirmAction = useCallback(() => {
    if (pendingAction === 'clearHistory') {
      if (clearHistory()) {
        showToast('Conversion history cleared', 'info');
      }
    } else if (pendingAction === 'clearFavourites') {
      if (clearFavourites()) {
        showToast('All favourites cleared', 'info');
      }
    } else if (pendingAction === 'resetPreferences') {
      if (resetPreferences()) {
        showToast('Preferences reset to defaults', 'info');
      }
    } else if (pendingAction === 'clearAllData') {
      const hOk = clearHistory();
      const fOk = clearFavourites();
      const pOk = resetPreferences();
      if (hOk && fOk && pOk) {
        showToast('All local UNITVERSE data cleared', 'info');
      }
    }
    setPendingAction(null);
  }, [clearFavourites, clearHistory, pendingAction, resetPreferences, showToast]);

  const modalConfig = (() => {
    switch (pendingAction) {
      case 'clearHistory':
        return {
          title: 'Clear Conversion History?',
          message:
            'This will permanently remove all saved conversion records from this browser. This action cannot be undone.',
          confirmLabel: 'Clear History',
        };
      case 'clearFavourites':
        return {
          title: 'Clear All Favourites?',
          message:
            'This will remove every saved favourite unit pair from this browser. This action cannot be undone.',
          confirmLabel: 'Clear Favourites',
        };
      case 'resetPreferences':
        return {
          title: 'Reset Preferences?',
          message:
            'This restores the default light theme and automatic decimal precision in LocalStorage.',
          confirmLabel: 'Reset Preferences',
        };
      case 'clearAllData':
        return {
          title: 'Clear All Local Data?',
          message:
            'This permanently deletes all conversion history, favourites, and saved preferences stored in this browser.',
          confirmLabel: 'Clear Everything',
        };
      default:
        return null;
    }
  })();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        <Sidebar
          activeCategoryId={converter.categoryId}
          activeView={activeView}
          historyCount={history.length}
          favouritesCount={favourites.length}
          onSelectCategory={handleSelectCategory}
          onNavigate={setActiveView}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeView === 'home' && (
            <Dashboard
              history={history}
              favourites={favourites}
              precision={precision}
              onSelectCategory={handleSelectCategory}
              onOpenConverter={() => setActiveView('converter')}
              onOpenHistory={() => setActiveView('history')}
              onOpenFavourites={() => setActiveView('favourites')}
              onReuseHistory={handleReuseHistory}
              onQuickConvertFavourite={handleQuickConvertFavourite}
              onLoadPreset={handleLoadPreset}
            />
          )}

          {activeView === 'converter' && (
            <div className="space-y-6">
              <ConversionCard
                category={converter.category}
                fromUnit={converter.fromUnit}
                toUnit={converter.toUnit}
                rawInput={converter.rawInput}
                precision={precision}
                output={converter.output}
                activeFavourite={activeFavourite}
                onSelectCategory={converter.selectCategory}
                onChangeInput={converter.setRawInput}
                onChangeFromUnit={converter.setFromUnitId}
                onChangeToUnit={converter.setToUnitId}
                onSwapUnits={converter.swapUnits}
                onChangePrecision={handlePrecisionChange}
                onClearInput={converter.clearInput}
                onResetConverter={() => {
                  converter.resetConverter();
                  showToast(`Reset ${getCategory(converter.categoryId).name} converter`, 'info');
                }}
                onCopyText={handleCopyText}
                onToggleFavourite={handleToggleFavourite}
                onOpenHistory={() => setActiveView('history')}
              />

              <UnitComparisonTable
                category={converter.category}
                fromUnit={converter.fromUnit}
                rawInput={converter.rawInput}
                precision={precision}
                isValidInput={converter.output.isValid}
                onSelectTargetUnit={converter.setToUnitId}
              />
            </div>
          )}

          {activeView === 'history' && (
            <HistoryPanel
              history={history}
              onReuse={handleReuseHistory}
              onCopy={handleCopyHistoryEntry}
              onDelete={handleDeleteHistoryItem}
              onRequestClearAll={() => setPendingAction('clearHistory')}
              onOpenConverter={() => setActiveView('converter')}
            />
          )}

          {activeView === 'favourites' && (
            <FavouritePanel
              favourites={favourites}
              onQuickConvert={handleQuickConvertFavourite}
              onAddFavourite={handleAddFavouriteFromPanel}
              onRenameFavourite={handleRenameFavourite}
              onRemoveFavourite={handleRemoveFavourite}
              onRequestClearAll={() => setPendingAction('clearFavourites')}
            />
          )}

          {activeView === 'about' && (
            <AboutPanel
              historyCount={history.length}
              favouritesCount={favourites.length}
              onRequestClearHistory={() => setPendingAction('clearHistory')}
              onRequestClearFavourites={() => setPendingAction('clearFavourites')}
              onRequestResetPreferences={() => setPendingAction('resetPreferences')}
              onRequestClearAllData={() => setPendingAction('clearAllData')}
            />
          )}
        </main>
      </div>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>UNITVERSE — Convert Anything. Understand Everything.</span>
          <span>100% local browser calculations · Data stored in LocalStorage</span>
        </div>
      </footer>

      <ToastNotification toasts={toasts} onDismiss={dismissToast} />

      <ConfirmationModal
        isOpen={pendingAction !== null}
        title={modalConfig?.title ?? ''}
        message={modalConfig?.message ?? ''}
        confirmLabel={modalConfig?.confirmLabel}
        isDestructive={pendingAction !== 'resetPreferences'}
        onConfirm={handleConfirmAction}
        onCancel={() => setPendingAction(null)}
      />
    </div>
  );
}
