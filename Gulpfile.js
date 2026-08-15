const { src, dest, series } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');

// Compilação do SASS
function styles() {
    return src('./src/sass/**/*.scss')
        .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
        .pipe(dest('./dist/css'));
}

// Compressão das imagens
function images() {
    return src('./images/**/*.{jpg,jpeg,png}')
        .pipe(imagemin())
        .pipe(dest('./dist/images'));
}

// Compressão do JavaScript
function scripts() {
    return src('./src/js/**/*.js')
        .pipe(uglify())
        .pipe(dest('./dist/js'));
}

// Tarefa padrão
exports.default = series(styles, images, scripts);