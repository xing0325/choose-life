import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import St from 'gi://St';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import {LockArt} from './lock.js';
export default class ChooseLife extends Extension {
    enable() {
        if (GLib.getenv('XDG_CURRENT_DESKTOP') !== 'GNOME') return;
        this.file = this.dir.get_child('edition');
        this.monitor = this.file.monitor_file(Gio.FileMonitorFlags.NONE, null);
        this.monitor.connect('changed', () => this.paint());
        this.context = St.ThemeContext.get_for_stage(global.stage);
        this.signal = this.context.connect('notify::theme', () => this.paint());
        this.art = new LockArt();
        this.mode = Main.sessionMode.connect('updated', () => this.paint());
        this.monitors = Main.layoutManager.connect_after('monitors-changed', () => this.paint());
        this.scale = this.context.connect_after('notify::scale-factor', () => this.paint());
        this.paint();
    }
    paint() {
        if (Main.sessionMode.currentMode !== 'user') {
            this.theme?.unload_stylesheet(this.sheet);
            this.theme = this.sheet = null;
            if (Main.sessionMode.currentMode === 'unlock-dialog') {
                try {
                    this.art.show(Main.screenShield?._dialog?._backgroundGroup, this.context.scale_factor);
                } catch (e) {
                    console.warn('Choose Life lock background unavailable', e);
                }
            }
            return;
        }
        this.art.clear();
        const edition = this.file.query_exists(null) && new TextDecoder().decode(this.file.load_contents(null)[1]).trim() === 'red' ? 'red' : 'orange';
        const theme = this.context.get_theme();
        if (this.sheet && theme === this.theme && this.edition === edition) return;
        this.theme?.unload_stylesheet(this.sheet);
        this.theme = theme;
        this.edition = edition;
        this.sheet = this.dir.get_child(edition + '.css');
        theme.load_stylesheet(this.sheet);
    }
    disable() {
        if (!this.context) return;
        Main.sessionMode.disconnect(this.mode);
        Main.layoutManager.disconnect(this.monitors);
        this.context.disconnect(this.scale);
        this.art.clear();
        this.art = null;
        this.monitor?.cancel();
        if (this.signal) this.context.disconnect(this.signal);
        this.theme?.unload_stylesheet(this.sheet);
        this.signal = this.sheet = this.theme = this.monitor = this.context = null;
    }
}
