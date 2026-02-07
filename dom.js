//ariables
let btn=document.querySelector('#new-quote');
let quote= document.querySelector('.quote');
let person=document.querySelector('.person');
const quotes=[
    {
        quote:"the greatest glory in living lies not in never falling, but in rising every time we fall.",
        person:'Nelson Mandalla'
    },
    {
        quote:"the way to get staretd is to quite talking and begin doing.",
        person:'waltn Disney'
    },
    {
        quote:"your time is limited so dont waste it living someone elses life.",
        person:'Steve Jobs'
    
    },
    {
        quote:"if life were predictable it would cease to be life and be without flavor.",
        person:'Eleanor Roosevelt'
    },
    {
        quote:"if you look at what your have in life you will always have more. if you look at what you dont have in life you will never have enough.",
        person:'Oprah Winfrey'
    },
    {
        quote:"you will face many defeats in life but never let yourself be defeated.",
        person:'Maya Angelou'
    },
    {
        quote:"in the end its not the years i n your life that count its the life in your years.",
        person:'Abram Lincoln'
    },
    {
        quote:"never let the fear of strength get in the way of doing what is right.",
        person:'Aung'
    },
];
btn.addEventListener('click',function(){
    let random=Math.floor(Math.random()*quotes.length);
    quote.innerText=quotes[random].quote;
    person.innerText=quotes[random].person;
})
