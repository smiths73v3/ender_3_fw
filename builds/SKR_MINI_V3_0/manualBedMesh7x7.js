module.exports = {
    extends: "builds/{{board_dir}}/base.js",
    include: "builds/features/manualBedMesh.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base-manual_mesh_7x7-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-base-manual_mesh_7x7-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 7]
        ]
    }
};
