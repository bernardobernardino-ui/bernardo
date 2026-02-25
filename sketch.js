var jogador;//cria o jogado mais no inicio ele nao aparecera ai precisa colocar o function draw
var jogadorPng
var imgInimigo
 var ginimigos
var imgboost
var gboost
var pontos = 1                   
var modojogo = "jogar"

function preload(){
 jogadorPng = loadImage("image.sans.png")
 imgInimigo=loadImage("image.chara-removebg-preview (3).png");
imgboost=loadImage("images__1_.7_almas_bust-removebg-preview.png")
imgpontos=loadImage("download.1_alma_pontos-removebg-preview.png")
}





function setup() {//setup e aonde cria as coisas
    createCanvas(1000,500)//faz o quadrado do jogo e a gente pode escolher o tamanho
    jogador = createSprite(200,500,50,50);//faz um sprite do tamanho que a gente quizer
    edges = createEdgeSprites();
    jogador.addImage(jogadorPng)
    ginimigos= new Group();
    gboost= new Group();
    gpontoos= new Group();


}





function draw() {// e a funcao desenhar
    background("black") //deixa a cor preta
    if (modojogo== "jogar"){
        drawSprites()//faz os sprites aparecerem
        inimigos()
        booost()
        ponto()
        gboost.forEach(boost=>{
        if(jogador.overlap(boost)){

        
            boost.remove()
            pontos+= 11
        } 
    
    
    
    
    
   
   
    })
        fill("white")
        textSize(20)
        text ("Pontuacao: "+pontos, 20, 50);
   



    ginimigos.forEach(inimigo=>{
        if(jogador.overlap(inimigo)){
            inimigo.remove()
            pontos -=1
        }
    
    })
gpontoos.forEach(pontoos=>{
        if(jogador.overlap(pontoos)){

        
            pontoos.remove()
            pontos+= 1
        } 
        })
    jogador.bounceOff(edges)
        if(keyDown("a")){
        jogador.position.x -= 20;



    } 
    if(keyDown("d")){
        jogador.position.x += 20;

    
    
    } 
        if (pontos <=0){
            modojogo = "fim"
        }


    }else if(modojogo === "fim"){
       
       textSize(30)
       textAlign(CENTER, CENTER);
        text("voce perdeu!!!!!!!!!!", 500, 250 )
    
    
    }
    








    



    

    

}





function inimigos(){
        if (frameCount % 40 ===0){
        for(var i=0; i<2; i++ ){

    
    inimigo = createSprite(random(0, 980), 0, 50);
    inimigo.addImage(imgInimigo)
    inimigo.velocityY= random(50, 1)
    inimigo.scale= 0.5
   inimigo.lifetime= 400
   ginimigos.add(inimigo)
}
}
}

    function booost(){
        if(frameCount % 1500 ===0){
            for(var i=0; i<1; i++ ){

                
    
        

    boost = createSprite(random(0, 980), 0, 50);
        boost.addImage(imgboost)
        boost.velocityY= random(50, 1)
        boost.scale= 0.5
        boost.lifetime= 400
        gboost.add(boost)
    }
     }   
    }

    function ponto(){
            if(frameCount % 20 ===0){
                pontoos = createSprite(random(0,980), 0, 50);
                pontoos.addImage(imgpontos)
                pontoos.velocityY= random(50, 1)
                pontoos.lifetime= 400
                gpontoos.add(pontoos)
                pontoos.scale= 0.1
            }

     }







