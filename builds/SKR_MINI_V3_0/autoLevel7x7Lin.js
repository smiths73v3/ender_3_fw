module.exports = {
    extends: "builds/{{board_dir}}/baseLin.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base-lin-auto_level_7x7-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-base-lin-auto_level_7x7-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 7]
        ]
    }
};
