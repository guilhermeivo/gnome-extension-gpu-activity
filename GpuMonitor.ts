
/* GpuMonitor.ts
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
import GLib from 'gi://GLib';

const kGPUStatusFile = '/sys/bus/pci/devices/0000:01:00.0/power/runtime_status';

const kRefreshInterval = 3;

export type state = 'active' | 'suspended' | 'unknown';

type functionStatusChanged = (status: state) => void;

export default class GpuMonitor {
    private _callback: functionStatusChanged | null;
    private _file: Gio.File;
    private _timerId: number | null;
    private _currentStatus: string | null;
    private _reading: boolean;
    private _destroyed: boolean;

    constructor(onStatusChanged: functionStatusChanged) {
        this._file = Gio.File.new_for_path(kGPUStatusFile);

        this._callback = onStatusChanged;
        this._timerId = null;
        this._currentStatus = null;
        this._reading = false;
        this._destroyed = false;
    }

    start() {
        this._checkStatus();

        this._timerId = GLib.timeout_add_seconds(
            GLib.PRIORITY_DEFAULT, kRefreshInterval, () => {
                if (this._destroyed)
                    return GLib.SOURCE_REMOVE;

                this._checkStatus();

                return GLib.SOURCE_CONTINUE;
            });
    }

    private _checkStatus() {
        if (this._reading || this._destroyed)
            return;

        this._reading = true;

        this._file.load_contents_async(null, (_file, result) => {
            this._reading = false;

            if (this._destroyed)
                return;

            try {
                const [, contents] = this._file.load_contents_finish(result);

                const status = new TextDecoder()
                    .decode(contents)
                    .trim();

                if (status !== 'active' && status !== 'suspended') {
                    this._notify('unknown');
                    return;
                }

                if (status !== this._currentStatus) {
                    this._currentStatus = status;
                    this._notify(status);
                }
            } catch (error) {
                this._notify('unknown');

                const message = error instanceof Error
                    ? error.message
                    : String(error);

                console.error(`[GPU Monitor] ${message}`);
            }
        });
    }

    private _notify(status: state) {
        this._callback?.(status);
    }

    stop() {
        this._destroyed = true;

        if (this._timerId !== null) {
            GLib.Source.remove(this._timerId);
            this._timerId = null;
        }

        this._callback = null;
    }
}
