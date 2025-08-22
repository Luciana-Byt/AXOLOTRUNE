gdjs.JUEGOCode = {};
gdjs.JUEGOCode.localVariables = [];
gdjs.JUEGOCode.GDNewTiledSpriteObjects1= [];
gdjs.JUEGOCode.GDNewTiledSpriteObjects2= [];
gdjs.JUEGOCode.GDNewTiledSpriteObjects3= [];
gdjs.JUEGOCode.GDAxoObjects1= [];
gdjs.JUEGOCode.GDAxoObjects2= [];
gdjs.JUEGOCode.GDAxoObjects3= [];
gdjs.JUEGOCode.GDCorazinesObjects1= [];
gdjs.JUEGOCode.GDCorazinesObjects2= [];
gdjs.JUEGOCode.GDCorazinesObjects3= [];
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1= [];
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects2= [];
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects3= [];
gdjs.JUEGOCode.GDPoisonGhostObjects1= [];
gdjs.JUEGOCode.GDPoisonGhostObjects2= [];
gdjs.JUEGOCode.GDPoisonGhostObjects3= [];
gdjs.JUEGOCode.GDrightObjects1= [];
gdjs.JUEGOCode.GDrightObjects2= [];
gdjs.JUEGOCode.GDrightObjects3= [];
gdjs.JUEGOCode.GDleftObjects1= [];
gdjs.JUEGOCode.GDleftObjects2= [];
gdjs.JUEGOCode.GDleftObjects3= [];
gdjs.JUEGOCode.GDDeathSnakeObjects1= [];
gdjs.JUEGOCode.GDDeathSnakeObjects2= [];
gdjs.JUEGOCode.GDDeathSnakeObjects3= [];
gdjs.JUEGOCode.GDGAME_9595OVERObjects1= [];
gdjs.JUEGOCode.GDGAME_9595OVERObjects2= [];
gdjs.JUEGOCode.GDGAME_9595OVERObjects3= [];
gdjs.JUEGOCode.GDReiniciarObjects1= [];
gdjs.JUEGOCode.GDReiniciarObjects2= [];
gdjs.JUEGOCode.GDReiniciarObjects3= [];
gdjs.JUEGOCode.GDDeathPlatafotmObjects1= [];
gdjs.JUEGOCode.GDDeathPlatafotmObjects2= [];
gdjs.JUEGOCode.GDDeathPlatafotmObjects3= [];
gdjs.JUEGOCode.GDFondoObjects1= [];
gdjs.JUEGOCode.GDFondoObjects2= [];
gdjs.JUEGOCode.GDFondoObjects3= [];
gdjs.JUEGOCode.GDMetaObjects1= [];
gdjs.JUEGOCode.GDMetaObjects2= [];
gdjs.JUEGOCode.GDMetaObjects3= [];


gdjs.JUEGOCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.JUEGOCode.GDAxoObjects1, gdjs.JUEGOCode.GDAxoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects2.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("PlatformerObject").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects2[k] = gdjs.JUEGOCode.GDAxoObjects2[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects2 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects2.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("Animation").setAnimationName("caminar");
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects2.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("Flippable").flipX(false);
}
}}

}


{

gdjs.copyArray(gdjs.JUEGOCode.GDAxoObjects1, gdjs.JUEGOCode.GDAxoObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects2.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("PlatformerObject").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects2[k] = gdjs.JUEGOCode.GDAxoObjects2[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects2 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects2.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("Animation").setAnimationName("caminar");
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects2.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects2[i].getBehavior("Flippable").flipX(true);
}
}}

}


{

/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( !(gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("Animation").setAnimationName("espera");
}
}}

}


};gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDCorazinesObjects1Objects = Hashtable.newFrom({"Corazines": gdjs.JUEGOCode.GDCorazinesObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects = Hashtable.newFrom({"PoisonGhost": gdjs.JUEGOCode.GDPoisonGhostObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDrightObjects1Objects = Hashtable.newFrom({"right": gdjs.JUEGOCode.GDrightObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects = Hashtable.newFrom({"PoisonGhost": gdjs.JUEGOCode.GDPoisonGhostObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDleftObjects1Objects = Hashtable.newFrom({"left": gdjs.JUEGOCode.GDleftObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects = Hashtable.newFrom({"DeathSnake": gdjs.JUEGOCode.GDDeathSnakeObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDrightObjects1Objects = Hashtable.newFrom({"right": gdjs.JUEGOCode.GDrightObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects = Hashtable.newFrom({"DeathSnake": gdjs.JUEGOCode.GDDeathSnakeObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDleftObjects1Objects = Hashtable.newFrom({"left": gdjs.JUEGOCode.GDleftObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects = Hashtable.newFrom({"PoisonGhost": gdjs.JUEGOCode.GDPoisonGhostObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects = Hashtable.newFrom({"DeathSnake": gdjs.JUEGOCode.GDDeathSnakeObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects = Hashtable.newFrom({"PoisonGhost": gdjs.JUEGOCode.GDPoisonGhostObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects = Hashtable.newFrom({"DeathSnake": gdjs.JUEGOCode.GDDeathSnakeObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathPlatafotmObjects1Objects = Hashtable.newFrom({"DeathPlatafotm": gdjs.JUEGOCode.GDDeathPlatafotmObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects = Hashtable.newFrom({"Axo": gdjs.JUEGOCode.GDAxoObjects1});
gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDMetaObjects1Objects = Hashtable.newFrom({"Meta": gdjs.JUEGOCode.GDMetaObjects1});
gdjs.JUEGOCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("Animation").setAnimationName("saltar");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isUsingControl("Right") ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("Flippable").flipX(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isUsingControl("Left") ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("Flippable").flipX(true);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.JUEGOCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Corazines"), gdjs.JUEGOCode.GDCorazinesObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDCorazinesObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDCorazinesObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDCorazinesObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDCorazinesObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "cora.mp3", false, 60, 1);
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(5);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Texto_Puntaje"), gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1);
{for(var i = 0, len = gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1[i].getBehavior("Text").setText("Score: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9869716);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "salto.mp3", false, 50, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDPoisonGhostObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariableString(gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDPoisonGhostObjects1[k] = gdjs.JUEGOCode.GDPoisonGhostObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDPoisonGhostObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDPoisonGhostObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].addPolarForce(180, 125, 0);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getBehavior("Flippable").flipX(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);
gdjs.copyArray(runtimeScene.getObjects("right"), gdjs.JUEGOCode.GDrightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDrightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDPoisonGhostObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].returnVariable(gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDPoisonGhostObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariableString(gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDPoisonGhostObjects1[k] = gdjs.JUEGOCode.GDPoisonGhostObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDPoisonGhostObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDPoisonGhostObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].addPolarForce(0, 125, 0);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getBehavior("Flippable").flipX(true);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);
gdjs.copyArray(runtimeScene.getObjects("left"), gdjs.JUEGOCode.GDleftObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDleftObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDPoisonGhostObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].returnVariable(gdjs.JUEGOCode.GDPoisonGhostObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDDeathSnakeObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariableString(gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDDeathSnakeObjects1[k] = gdjs.JUEGOCode.GDDeathSnakeObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDDeathSnakeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDDeathSnakeObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].addPolarForce(180, 125, 0);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getBehavior("Flippable").flipX(false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);
gdjs.copyArray(runtimeScene.getObjects("right"), gdjs.JUEGOCode.GDrightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDrightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDDeathSnakeObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].returnVariable(gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDDeathSnakeObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariableString(gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDDeathSnakeObjects1[k] = gdjs.JUEGOCode.GDDeathSnakeObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDDeathSnakeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDDeathSnakeObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].addPolarForce(0, 125, 0);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getBehavior("Flippable").flipX(true);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);
gdjs.copyArray(runtimeScene.getObjects("left"), gdjs.JUEGOCode.GDleftObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDleftObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDDeathSnakeObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].returnVariable(gdjs.JUEGOCode.GDDeathSnakeObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("GAME_OVER"), gdjs.JUEGOCode.GDGAME_9595OVERObjects1);
gdjs.copyArray(runtimeScene.getObjects("Reiniciar"), gdjs.JUEGOCode.GDReiniciarObjects1);
gdjs.copyArray(runtimeScene.getObjects("left"), gdjs.JUEGOCode.GDleftObjects1);
gdjs.copyArray(runtimeScene.getObjects("right"), gdjs.JUEGOCode.GDrightObjects1);
{for(var i = 0, len = gdjs.JUEGOCode.GDrightObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDrightObjects1[i].hide();
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDleftObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDleftObjects1[i].hide();
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i].hide();
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDReiniciarObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDReiniciarObjects1[i].hide();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
/* Reuse gdjs.JUEGOCode.GDPoisonGhostObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDPoisonGhostObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDPoisonGhostObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
/* Reuse gdjs.JUEGOCode.GDDeathSnakeObjects1 */
{for(var i = 0, len = gdjs.JUEGOCode.GDDeathSnakeObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDDeathSnakeObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").setCanJump();
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("PoisonGhost"), gdjs.JUEGOCode.GDPoisonGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDPoisonGhostObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
gdjs.copyArray(runtimeScene.getObjects("GAME_OVER"), gdjs.JUEGOCode.GDGAME_9595OVERObjects1);
gdjs.copyArray(runtimeScene.getObjects("Reiniciar"), gdjs.JUEGOCode.GDReiniciarObjects1);
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "game over.mp3", false, 50, 1);
}{for(var i = 0, len = gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i].hide(false);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDReiniciarObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDReiniciarObjects1[i].hide(false);
}
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GameOverTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("DeathSnake"), gdjs.JUEGOCode.GDDeathSnakeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathSnakeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
gdjs.copyArray(runtimeScene.getObjects("GAME_OVER"), gdjs.JUEGOCode.GDGAME_9595OVERObjects1);
gdjs.copyArray(runtimeScene.getObjects("Reiniciar"), gdjs.JUEGOCode.GDReiniciarObjects1);
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "game over.mp3", false, 50, 1);
}{for(var i = 0, len = gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i].hide(false);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDReiniciarObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDReiniciarObjects1[i].hide(false);
}
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GameOverTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("GAME_OVER"), gdjs.JUEGOCode.GDGAME_9595OVERObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i].isVisible() ) {
        isConditionTrue_1 = true;
        gdjs.JUEGOCode.GDGAME_9595OVERObjects1[k] = gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length = k;
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if (isConditionTrue_1) {
isConditionTrue_1 = false;
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "GameOverTimer") >= 2;
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "JUEGO", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("DeathPlatafotm"), gdjs.JUEGOCode.GDDeathPlatafotmObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDDeathPlatafotmObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JUEGOCode.GDAxoObjects1 */
gdjs.copyArray(runtimeScene.getObjects("GAME_OVER"), gdjs.JUEGOCode.GDGAME_9595OVERObjects1);
gdjs.copyArray(runtimeScene.getObjects("Reiniciar"), gdjs.JUEGOCode.GDReiniciarObjects1);
{for(var i = 0, len = gdjs.JUEGOCode.GDAxoObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDAxoObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.sound.playSound(runtimeScene, "game over.mp3", false, 50, 1);
}{for(var i = 0, len = gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDGAME_9595OVERObjects1[i].hide(false);
}
}{for(var i = 0, len = gdjs.JUEGOCode.GDReiniciarObjects1.length ;i < len;++i) {
    gdjs.JUEGOCode.GDReiniciarObjects1[i].hide(false);
}
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GameOverTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Axo"), gdjs.JUEGOCode.GDAxoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Meta"), gdjs.JUEGOCode.GDMetaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDAxoObjects1Objects, gdjs.JUEGOCode.mapOfGDgdjs_9546JUEGOCode_9546GDMetaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JUEGOCode.GDAxoObjects1.length;i<l;++i) {
    if ( gdjs.JUEGOCode.GDAxoObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.JUEGOCode.GDAxoObjects1[k] = gdjs.JUEGOCode.GDAxoObjects1[i];
        ++k;
    }
}
gdjs.JUEGOCode.GDAxoObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "FINAL", false);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Pou music.mp3", true, 70, 1);
}}

}


};

gdjs.JUEGOCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.JUEGOCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.JUEGOCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.JUEGOCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.JUEGOCode.GDAxoObjects1.length = 0;
gdjs.JUEGOCode.GDAxoObjects2.length = 0;
gdjs.JUEGOCode.GDAxoObjects3.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects1.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects2.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects3.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects2.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects3.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects1.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects2.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects3.length = 0;
gdjs.JUEGOCode.GDrightObjects1.length = 0;
gdjs.JUEGOCode.GDrightObjects2.length = 0;
gdjs.JUEGOCode.GDrightObjects3.length = 0;
gdjs.JUEGOCode.GDleftObjects1.length = 0;
gdjs.JUEGOCode.GDleftObjects2.length = 0;
gdjs.JUEGOCode.GDleftObjects3.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects1.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects2.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects3.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects2.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects3.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects1.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects2.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects3.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects1.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects2.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects3.length = 0;
gdjs.JUEGOCode.GDFondoObjects1.length = 0;
gdjs.JUEGOCode.GDFondoObjects2.length = 0;
gdjs.JUEGOCode.GDFondoObjects3.length = 0;
gdjs.JUEGOCode.GDMetaObjects1.length = 0;
gdjs.JUEGOCode.GDMetaObjects2.length = 0;
gdjs.JUEGOCode.GDMetaObjects3.length = 0;

gdjs.JUEGOCode.eventsList1(runtimeScene);
gdjs.JUEGOCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.JUEGOCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.JUEGOCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.JUEGOCode.GDAxoObjects1.length = 0;
gdjs.JUEGOCode.GDAxoObjects2.length = 0;
gdjs.JUEGOCode.GDAxoObjects3.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects1.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects2.length = 0;
gdjs.JUEGOCode.GDCorazinesObjects3.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects1.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects2.length = 0;
gdjs.JUEGOCode.GDTexto_9595PuntajeObjects3.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects1.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects2.length = 0;
gdjs.JUEGOCode.GDPoisonGhostObjects3.length = 0;
gdjs.JUEGOCode.GDrightObjects1.length = 0;
gdjs.JUEGOCode.GDrightObjects2.length = 0;
gdjs.JUEGOCode.GDrightObjects3.length = 0;
gdjs.JUEGOCode.GDleftObjects1.length = 0;
gdjs.JUEGOCode.GDleftObjects2.length = 0;
gdjs.JUEGOCode.GDleftObjects3.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects1.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects2.length = 0;
gdjs.JUEGOCode.GDDeathSnakeObjects3.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects1.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects2.length = 0;
gdjs.JUEGOCode.GDGAME_9595OVERObjects3.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects1.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects2.length = 0;
gdjs.JUEGOCode.GDReiniciarObjects3.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects1.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects2.length = 0;
gdjs.JUEGOCode.GDDeathPlatafotmObjects3.length = 0;
gdjs.JUEGOCode.GDFondoObjects1.length = 0;
gdjs.JUEGOCode.GDFondoObjects2.length = 0;
gdjs.JUEGOCode.GDFondoObjects3.length = 0;
gdjs.JUEGOCode.GDMetaObjects1.length = 0;
gdjs.JUEGOCode.GDMetaObjects2.length = 0;
gdjs.JUEGOCode.GDMetaObjects3.length = 0;


return;

}

gdjs['JUEGOCode'] = gdjs.JUEGOCode;
