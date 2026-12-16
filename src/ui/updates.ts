import type { AppUpdates, Release } from '@fionapreroll/app-updates'
import {
  askAboutUpdates,
  type DialogOptions,
  offerReinstall,
  offerUpdate,
} from '@fionapreroll/app-updates/dialog'
import { currentLanguage, t } from '../i18n'
import { appUpdates, updateOnStart } from '../updates'
import { cancelOnBack } from './dom'
import { APP_RELEASE } from './home'

/**
 * The library's dialogs in Spark Hunt's words, closed by Android's back button too, with the
 * release page for an update that has to be installed anew.
 */
function options(): DialogOptions {
  return {
    language: currentLanguage(),
    opened: (modal, close) => cancelOnBack(modal, close),
    releasePage: APP_RELEASE,
  }
}

/** At the app's start, with the library's dialogs: see `updateOnStart`. */
export function offerUpdates(updates?: AppUpdates): Promise<void> {
  return updateOnStart(
    {
      ask: () => askAboutUpdates(t, options()),
      offer: (release) => offer(release, updates),
      reinstall: (release) => offerReinstall(release, t, options()),
    },
    updates,
  )
}

/** A new version: download and install it now, or later (see `offerUpdate`). */
export function offer(release: Release, updates: AppUpdates = appUpdates()): void {
  offerUpdate(updates, release, t, options())
}
