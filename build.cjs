// 本地编译。只输出离线手册、工作台及配套文件。
const path=require('node:path');
process.chdir(path.join(__dirname, 'src'));
require('./src/make.cjs');
require('./src/forms.cjs');
require('./src/alltests.cjs');
