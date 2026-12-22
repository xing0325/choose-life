set -g pure_color_primary d8d5cc
set -g pure_color_success d58a56
set -g pure_color_mute a19f97
set -g pure_color_info ceac73
set -g fish_color_command d8d5cc
set -g fish_color_param d8d5cc
set -g fish_color_autosuggestion a19f97
if string match -q '*/red' "$CHOOSE_PLATE"
    set -g pure_color_success c47b74
end
function fish_greeting
    set -l accent d58a56
    if string match -q '*/red' "$CHOOSE_PLATE"
        set accent c47b74
    end
    if test "$COLUMNS" -ge 58; and test "$LINES" -ge 16
        while read -l row
            set_color d8d5cc
            printf '%s' (string sub -s 1 -l 37 -- "$row")
            set_color $accent
            printf '%s\n' (string sub -s 38 -- "$row")
        end < (dirname "$CHOOSE_PLATE")/choose.txt
    else
        set_color $accent
        printf 'Choose life.\n'
    end
    set_color normal
    if test "$LINES" -ge 16
        printf '\n'
        command fastfetch --config "$CHOOSE_PLATE.jsonc"
    end
end
