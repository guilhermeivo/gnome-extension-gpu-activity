/* GpuIndicator.ts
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

import GObject from 'gi://GObject';
import Gio from 'gi://Gio';
import St from 'gi://St';

import {
    Extension,
    gettext as _
} from 'resource:///org/gnome/shell/extensions/extension.js';

import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';

import { state } from "./GpuMonitor.js";

interface StateConfig {
    icon: string;
    label: string;
}

const GpuIndicator = GObject.registerClass(
class GpuIndicator extends PanelMenu.Button {
    private _icon: St.Icon | null = null;
    private _label: St.Label | null = null;
    private _extensionPath: string;
    private _states: Record<state, StateConfig>;

    constructor(menuAlignment: number, nameText: string) {
        super(menuAlignment, nameText, false);

        const ext = Extension.lookupByURL(import.meta.url)!;
        this._extensionPath = ext.path;

        this._states = {
            active: {
                icon: 'icons/active-icon.svg',
                label: _('GPU Active'),
            },
            suspended: {
                icon: 'icons/suspended-icon.svg',
                label: _('GPU Suspended'),
            },
            unknown: {
                icon: 'icons/unknown-icon.svg',
                label: _('Unknown state'),
            },
        };

        this._icon = new St.Icon({
            gicon: this._loadIcon('unknown'),
            style_class: 'system-status-icon',
        })
        this.add_child(this._icon);

        const textItem = new PopupMenu.PopupBaseMenuItem({
            reactive: false,
            can_focus: false,
        });

        this._label = new St.Label();
        textItem.add_child(this._label);

        if (this.menu instanceof PopupMenu.PopupMenu)
            this.menu.addMenuItem(textItem);

        this._updateVisual('unknown');
    }

    private _loadIcon(key: state): Gio.Icon {
        const relativePath = (this._states[key] ?? this._states.unknown).icon;
        return Gio.icon_new_for_string(`${this._extensionPath}/${relativePath}`);
    }

    updateStatus(status: state) {
        this._updateVisual(status);
    }

    private _updateVisual(status: state) {
        const state = this._states[status] ?? this._states.unknown;

        this._icon?.set_gicon(this._loadIcon(status));
        this._label?.set_text(state.label);
    }

    destroy() {
        super.destroy();
    }
});

export default GpuIndicator;
