// // // document.write('hello world');
// // // console.log('hello world');
// // // window.alert('hello world');
// // // document.querySelector('h1').style.color='red';
// // // document.write("<h1>hello world</h1>");
// // // console.log('hi');
// // // console.error('test');
// // // window.alert('hi');
// // // window.print('yes');
// // // window.document.write('yasmeen');
// // // window.console.error('test');
// // // print();
// // // document.writeln(typeof 'hello');
// // // document.writeln(typeof 10);
// // // document.writeln(typeof 10.5);
// // // document.writeln(typeof true);
// // // document.writeln(typeof undefined);
// // // document.writeln(typeof null);

// // // var x = 10;
// // // let y = 20;
// // // const v = 30;
// // // console.log(x);
// // // console.log(y);
// // // console.log(v);


// // // let names = ['ahmed', 'ali', 'mazen'];
// // // names.push('gamal');
// // // names.unshift('mahmoud');
// // // console.log(names);

// // // names.shift();
// // // console.log(names);

// // // console.log(names.shift());
// // // console.log(names);

// // // names.pop();
// // // console.log(names);

// // // console.log(names.pop());
// // // console.log(names);
// // // names.splice(0,1);
// // // console.log(names);
// // // names.splice(1,0,'gamal', 'mona');
// // // console.log(names);
// // // console.log(names.slice(0,2));
// // // console.log(names.indexOf('ahmed', 1));
// // // let names = ['ahmed', 'ali', 'mazen','gamal','ali', 'ahmed'];
// // // console.log(names.lastIndexOf('ali'));
// // // console.log(names.lastIndexOf('ahmed', -1));
// // // console.log(names.includes('mazen', 1));

// // // let arr = ['ahmed', 'zyad', 'salem', 'mazen'];
// // // console.log(arr.reverse());
// // // let arr = [1, 6, 3, 2, 7];

// // // let arr1 = ['ahmed', 'ali', 'mazen'];
// // // // let arr2 = ['gamal', 'kareem', 'omar'];
// // // // arr1 += arr2;
// // // // console.log(arr1);
// // // // console.log(typeof arr1);
// // // // console.log(arr1.concat(arr2));
// // // // console.log(arr1.concat(arr2, 'mona'));
// // // console.log(arr1.join());
// // // console.log(typeof arr1.join());
// // // console.log(arr1.join('-'));

// // // let head = document.getElementById('head');
// // // console.log(head);

// // // let head = document.getElementsByClassName('head')[0];
// // // head.style.color = 'red';
// // // console.log(head);
// // // let head = document.getElementsByTagName('h1')[0];
// // // head.style.color = 'red';
// // //  console.log(head);
// // // let head = document.querySelector('#head');
// // // head.style.color = 'red';
// // //  console.log(head);

// // // let head = document.querySelectorAll('h1');
// // //  head.style.color = 'red';
// // //  console.log(head);


// // // let body = document.body;
// // // body.style.background ='#444';
// // // console.log(body);

// // // let title = document.title;
// // // title = 'yasmeen';
// // // console.log(title);

// // // let links = document.links[1];
// // // links.href = ' https://www.google.com';
// // // console.log(links.href);

// // // let forms = document.forms[0];
// // // console.log(forms);

// // // let img = document.getElementById('img');
// // // console.log(img);
// // // console.log(img.alt);
// // // console.log(img.src);
// // // // console.log(img.className);
// // // console.log(img.hasAttributes());
// // // console.log(img.attributes);
// // // console.log(img.attributes[0]);
// // // img.setAttribute('alt', 'ahmed');
// // // console.log(img);
// // // console.log(img.alt);
// // // img.removeAttribute('alt');
// // // console.log(img);

// // // let container = document.getElementById('container');
// // // console.log(container);
// // // console.log(container.outerHTML);
// // // console.log(container.innerHTML);

// // // container.outerHTML = '<p>hello</p>';
// // // console.log(container.outerHTML);
// // // container.innerHTML = '<p>hello</p>';
// // // container.innerText = '<p>hello</p>';
// // // container.outerText = '<p>hello</p>';
// // // container.textContent = '<p>hello</p>';

// // // let ele = document.getElementById('second');
// // // console.log(ele.parentElement);
// // // console.log(ele.previousElementSibling);
// // // // ele.nextElementSibling.innerHTML = 'test';
// // // ele.nextElementSibling.remove();
// // // console.log(ele.nextElementSibling);
// // // console.log(ele.previousSibling);


// // // let container = document.getElementById('container');
// // // container.innerText = '<p>hello</p>';
// // // container.innerHTML = '<p>hi</p>';
// // // console.log(container);

// // // let container = document.getElementById('container');
// // // container.innerText = 'hello world';
// // // container.style.backgroundColor = '#4444447c';
// // // /انشاء العنصر   
// // let container = document.createElement('div');
// // let head = document.createElement('h1');
// // let img = document.createElement('img');

// // // اضافة المحتوي
// // let content = document.createTextNode('hello world');
// // head.appendChild(content);
// // img.src = 'img.jpg';
// // img.style.width = '100px';

// // // اضافة العنصر ف المكان المراد
// // container.appendChild(head);
// // container.appendChild(img);
// // document.body.appendChild(container);
// // console.log(container);
// // container.style.background = '#666';
// // container.style.color = '#fff';
// // container.style.padding = '10px';
// // container.style.textAlign = 'center';

// let names = ['ahmed', 'ali', 'gamal', 'abdelrahman'];
// let ages = ['18 years old', '17 years old', '22 years old', '20 years old']
// let container = document.createElement('div');
// document.body.appendChild(container);
// container.style.textAlign = 'center';

// function element(name,ages)
// {
//       let card = document.createElement('div');
//       let title = document.createElement('h2');
//       let age = document.createElement('p');
//       let img = document.createElement('img');

//       let head = document.createTextNode(name);
//       let age2 = document.createTextNode(ages);
//        img.src = 'img.jpg';
//        title.appendChild(head);
//        age.appendChild(age2);

//         card.style.width = '40%';
//         card.style.background = '#666';
//         card.style.color = '#fff';
//         card.style.padding = '10px';
//         card.style.margin = '5px';
//         card.style.display = 'inline-block';


//         img.style.width = '100%';
//        card.appendChild(title);
//        card.appendChild(age);
//         card.appendChild(img);

//        container.appendChild(card);
// }
// for(let i=0; i<4;i++)
// {
//     element(names[i], ages[i]);
// }

let btn = document.getElementById('btn');
// btn.onclick = ()=>{}
// btn.onclick = function(){
//     console.log('hello');
// }
// function hello()
// {
//     console.log('hello');
// }
// btn.onclick = hello;

// btn.addEventListener('click', function()
// {
//     console.log('clicked');
// })
// btn.onmouseup = function()
// {
//     console.log('click');
// }
// btn.onmousedown = function () {
//     console.log('click');
// }
// btn.onmouseover = function () {
//     console.log('click');
// }
// btn.onmouseout = function () {
//     console.log('click');
// }
// btn.onmousemove = function () {
//     console.log('click');
// }

// let inp = document.getElementById('inp');
// let i =1;
// inp.onkeyup = function()
// {
//     console.log('click' + i++);
// }
// inp.onkeydown = function()
// {
//     console.log('click' + i++);
// // }
// inp.onfocus = function()
// {
//     inp.style.border = '2px solid #f00';
// }
// inp.onblur = function () {
//     inp.style.border = 'none';
// }
// onload = function()
// {
//     document.body.style.background = 'black';
// }
// onresize = function()
// {
//         document.body.style.background = 'black';
// }
// let dollar = document.getElementById('dollar');
// let pound = document.getElementById('pound');
// dollar.onkeyup = function()
// {
//     // console.log(dollar.value);
//     pound.value = dollar.value * 15.6;
// }
// pound.onkeyup = function () {
//     // console.log(dollar.value);
//     dollar.value = pound.value / 15.6;
// }
// let after = document.getElementById('after');
// let before = document.getElementById('before');
// let append = document.getElementById('append');
// let content = document.getElementById('content');
// let container = document.getElementById('container');

// container.style.backgroundColor = '#ffa';
// container.style.height = '50px';

// after.onclick = function()
// {
//     container.after(content);
// }
// before.onclick = function()
// {
//     container.before(content);
// }
// append.onclick = function()
// {
//     container.append(content);
// }

// let hello = document.getElementById('hello');
// hello.onclick = function()
// {
//     hello.classList.add("name");
// }
// hello.oncontextmenu = function()
// {
//     hello.classList.remove("name");
// }
// hello.onclick = function()
// {
//     hello.classList.toggle('name');
// }
// let txt = document.getElementById('txt');
// let myBtn = document.getElementById('btn');
// onload = function()
// {
//     txt.focus();
//     myBtn.click();
//     txt.value = 'yasmin';
// }
// myBtn.onclick = function()
// {
    // myBtn.style.background = '#ffa';
// }
// txt.oncontextmenu = function()
// {
    // txt.blur();
// }