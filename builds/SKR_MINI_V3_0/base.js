module.exports = {
    extends: "builds/{{board_dir}}/default.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-base-{{uid}}"
    },
    configuration: {
        enable: [
            ["STRING_CONFIG_H_AUTHOR", "(Dust, valerionew, Ender-3, zisismaras,smiths73v3)"],
            //standard leveling menu helper
            "LCD_BED_TRAMMING",
            "BED_TRAMMING_INCLUDE_CENTER"
        ]
    },
    configuration_adv: {
        enable: [
            //octoprint
            "HOST_ACTION_COMMANDS"
        ]
    }
};
