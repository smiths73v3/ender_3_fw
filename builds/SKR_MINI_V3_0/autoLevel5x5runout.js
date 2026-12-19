module.exports = {
    extends: "builds/{{board_dir}}/autoLevel5x5.js",
    include: "builds/features/runout.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-auto_level_5x5_runout-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-auto_level_5x5_runout-{{uid}}"
    },
    configuration: {
        enable: [
        ]
    }
};
