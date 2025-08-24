var quotes=[
   {
    Text:"“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”"
   , author:" Marilyn Monroe"
},
{
    Text:"“So many books, so little time.”",
    author:"Frank Zappa"
},
{
    Text:"Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”"
    ,author:"Albert Einstein"
},
{
    Text:"“A room without books is like a body without a soul.”",
    author:"Marcus Tullius Cicero"

},

{
    Text:"Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
    author:"Bernard M. Baruch"
},

{
    Text:"You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
    author:" Dr. Seuss"
},
{
    Text:"“You only live once, but if you do it right, once is enough.”",
    author:"Mae West"
},
{
    Text:"“Be the change that you wish to see in the world.”",
    author:"Mahatma Gandhi"
},

{
    Text:"If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals"

    ,author:" J.K. Rowling"
},
{
    Text:"“If you tell the truth, you don't have to remember anything.”",
    author:"Mark Twain"
}

];
console.log(quotes[0].author);


var LastIndex = -1;

function NewQuote(){
var randomIndex;
for(;;){
    randomIndex=Math.floor(Math.random()*quotes.length)
    if(randomIndex !=LastIndex){
        break
    }
}
LastIndex=randomIndex;
document.getElementById("quote").innerHTML=quotes[randomIndex].Text;
document.getElementById("author").innerHTML="_"+ quotes[randomIndex].author+"_";
}
