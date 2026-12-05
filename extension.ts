/* extension.ts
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

import Gio from 'gi://Gio';

import {
    Extension,
    ExtensionMetadata,
    gettext as _
} from 'resource:///org/gnome/shell/extensions/extension.js';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';

import GpuMonitor from './GpuMonitor.js';
import GpuIndicator from './GpuIndicator.js';

export default class GPUActivityExtension extends Extension {
    private _settings?: Gio.Settings | null = null;
    private _indicator: InstanceType<typeof GpuIndicator> | null = null;
    private _monitor: GpuMonitor | null = null;

    constructor(metadata: ExtensionMetadata) {
        super(metadata);

        this.initTranslations();
    }

    enable() {
        this._settings = this.getSettings();

        this._indicator = new GpuIndicator(0.0, this.metadata.name);
        Main.panel.addToStatusArea(this.uuid, this._indicator);

        this._monitor = new GpuMonitor((status) => {
            this._indicator?.updateStatus(status);
        });

        this._monitor.start();

        this._settings.bind('show-indicator', this._indicator, 'visible', Gio.SettingsBindFlags.DEFAULT);

        this._settings.connect('changed::show-indicator', (settings, key) => {
            console.debug(`${key} = ${settings.get_value(key).print(true)}`);
        });
    }

    disable() {
        this._monitor?.stop();
        this._monitor = null;

        this._indicator?.destroy();
        this._indicator = null;

        this._settings = undefined;
    }
}
