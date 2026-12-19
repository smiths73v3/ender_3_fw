module.exports = {
    extends: "builds/{{board_dir}}/base.js",
    include: "builds/features/linearAdvance.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base_lin-{{uid}}",
        nightly_name: "{{board_name}}-{{marlin_version}}-base_lin-{{uid}}"
    }
};
