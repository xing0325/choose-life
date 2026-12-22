import St from 'gi://St';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

// Only decorate the native background actors. No interaction with the prompt.
export class LockArt {
    constructor() {
        this.layers = new Map();
        this.file = Gio.File.new_for_path(GLib.build_filenamev([
            GLib.get_home_dir(), 'ai-dojo', 'choose-life', 'wallpapers',
            'selective-color', '13-television.jpg',
        ]));
    }

    show(group, scale) {
        if (!group || !this.file.query_exists(null)) return;
        for (const actor of group.get_children()) {
            const blur = actor.get_effect('blur');
            if (!blur || !actor.has_style_class_name?.('screen-shield-background')) continue;
            if (!this.layers.has(actor)) {
                const art = new St.Widget({
                    reactive: false, width: actor.width, height: actor.height,
                    style: 'background-image: url("' + this.file.get_uri() + '"); background-size: cover;',
                });
                actor.add_child(art);
                const id = actor.connect('destroy', () => this.layers.delete(actor));
                this.layers.set(actor, {art, blur, id, radius: blur.radius, brightness: blur.brightness});
            }
            blur.set({radius: 16 * scale, brightness: 0.74});
        }
    }

    clear() {
        for (const [actor, item] of this.layers) {
            actor.disconnect(item.id);
            item.art.destroy();
            item.blur.set({radius: item.radius, brightness: item.brightness});
        }
        this.layers.clear();
    }
}
