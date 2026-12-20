/* 所有脚本都加载完后再初始化 */
if (matchMedia('(max-width:720px)').matches) $('#map').open = false;
selectModule(curMod);
renderFilter();
drawSet();
