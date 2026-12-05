/* prefs.ts
 *
 * GPU Activity: Show GPU activity on the device
 * Copyright (C) 2026 Guilherme Ivo Bozi
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import Adw from 'gi://Adw';
import Gio from 'gi://Gio';

import {
    ExtensionPreferences,
    ExtensionMetadata,
    gettext as _
} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class GPUActivityPreferences extends ExtensionPreferences {
    private _settings?: Gio.Settings;

    constructor(metadata: ExtensionMetadata) {
        super(metadata);

        this.initTranslations();
    }

    // @ts-ignore: Adw.PreferencesWindow it is deprecated in Libadwaita, but it
    // is still the GNOME Shell standard
    async fillPreferencesWindow(window: Adw.PreferencesWindow): Promise<void> {
        const page = new Adw.PreferencesPage({
            title: _('General'),
            icon_name: 'dialog-information-symbolic',
        });
        window.add(page);

        const group = new Adw.PreferencesGroup({
            title: _('Appearance'),
            description: _('Configure the appearance of the extension'),
        });
        page.add(group);

        const row = new Adw.SwitchRow({
            title: _('Show Indicator'),
            subtitle: _('Whether to show the panel indicator'),
        });
        group.add(row);

        this._settings = this.getSettings();
        this._settings.bind('show-indicator', row, 'active', Gio.SettingsBindFlags.DEFAULT);

        return Promise.resolve();
    }
}
