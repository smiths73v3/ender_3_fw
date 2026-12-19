module.exports = {
    extends: "builds/{{board_dir}}/baseLin.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-auto_level_5x5_lin-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-auto_level_5x5_lin-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 5]
        ]
    }
};
