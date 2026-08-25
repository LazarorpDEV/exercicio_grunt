module.exports = function(grunt) {

    grunt.initConfig({

        less: {
            development: {
                files: {
                    'dist/css/style.css': 'src/less/style.less'
                }
            }
        },

        uglify: {
            target: {
                files: {
                    'dist/js/main.min.js': 'src/js/main.js'
                }
            }
        }

    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    grunt.registerTask('default', ['less', 'uglify']);

};