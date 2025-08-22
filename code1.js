gdjs.FINALCode = {};
gdjs.FINALCode.localVariables = [];
gdjs.FINALCode.GDFondoObjects1= [];
gdjs.FINALCode.GDFondoObjects2= [];
gdjs.FINALCode.GDArenaObjects1= [];
gdjs.FINALCode.GDArenaObjects2= [];
gdjs.FINALCode.GDcuevaObjects1= [];
gdjs.FINALCode.GDcuevaObjects2= [];
gdjs.FINALCode.GDAxoObjects1= [];
gdjs.FINALCode.GDAxoObjects2= [];
gdjs.FINALCode.GDFinalNivelObjects1= [];
gdjs.FINALCode.GDFinalNivelObjects2= [];


gdjs.FINALCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FinalNivel");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FinalNivel") >= 2;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "JUEGO", false);
}}

}


};

gdjs.FINALCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.FINALCode.GDFondoObjects1.length = 0;
gdjs.FINALCode.GDFondoObjects2.length = 0;
gdjs.FINALCode.GDArenaObjects1.length = 0;
gdjs.FINALCode.GDArenaObjects2.length = 0;
gdjs.FINALCode.GDcuevaObjects1.length = 0;
gdjs.FINALCode.GDcuevaObjects2.length = 0;
gdjs.FINALCode.GDAxoObjects1.length = 0;
gdjs.FINALCode.GDAxoObjects2.length = 0;
gdjs.FINALCode.GDFinalNivelObjects1.length = 0;
gdjs.FINALCode.GDFinalNivelObjects2.length = 0;

gdjs.FINALCode.eventsList0(runtimeScene);
gdjs.FINALCode.GDFondoObjects1.length = 0;
gdjs.FINALCode.GDFondoObjects2.length = 0;
gdjs.FINALCode.GDArenaObjects1.length = 0;
gdjs.FINALCode.GDArenaObjects2.length = 0;
gdjs.FINALCode.GDcuevaObjects1.length = 0;
gdjs.FINALCode.GDcuevaObjects2.length = 0;
gdjs.FINALCode.GDAxoObjects1.length = 0;
gdjs.FINALCode.GDAxoObjects2.length = 0;
gdjs.FINALCode.GDFinalNivelObjects1.length = 0;
gdjs.FINALCode.GDFinalNivelObjects2.length = 0;


return;

}

gdjs['FINALCode'] = gdjs.FINALCode;
