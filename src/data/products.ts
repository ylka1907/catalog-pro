export interface Product {
    id:number;
    name:string;
    category:string;
    price:number;
    description:string;
    image:string;
}

export const products: Product[]=[
    {
    id:1,
    name:"Диван <<Комфорт>>",
    category:"Диваны",
    price:45900,
    description:"Мягкий угловой диван с обивкой из велюра. Отлично подходит для гостиной.",
    image:"https://plus.unsplash.com/premium_photo-1683141389818-77fd3485334b?q=80&w=1238&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
 {
    id:2,
    name:"Обеденный стол <<Сканди>>",
    category:"Столы",
    price:18900,
    description:"Деревянный стол на 6 персон в скандинавском стиле.",
    image:"https://plus.unsplash.com/premium_photo-1675744019321-f90d6d719da7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
}, 
{
    id:3,
    name:"Стул <<Лофт>>",
    category:"Стулья",
    price:5900,
    description:"Эргономичный стул с мягкой обивкой и металлическим основанием.",
    image:"https://plus.unsplash.com/premium_photo-1678074057896-eee996d4a23e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
}, 
{
    id:4,
    name:"Шкаф-купе <<Простор>>",
    category:"Шкафы",
    price:32900,
    description:"Вместительный шкаф-купе с зеркальными дверями и удобными полками.",
    image:"https://plus.unsplash.com/premium_photo-1670076515866-73822a3d610d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:5,
    name:"Кровать <<Облако>>",
    category:"Кровати",
    price:27900,
    description:"Двуспальная кровать с мягким изголовьем и подъёмным механизмом.",
    image:"https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:6,
    name:"Журнальный столик <<Минимал>>",
    category:"Столы",
    price:8900,
    description:"Компактный столик из массива дуба.",
    image:"https://images.unsplash.com/photo-1594000311835-6d564e5a46b3?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:7,
    name:"Кресло <<Релакс>>",
    category:"Кресла",
    price:14900,
    description:"Мягкое кресло с высокой спинкой для чтения и отдыха.",
    image:"https://images.unsplash.com/photo-1611967164521-abae8fba4668?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:8,
    name:"Тумба прикроватная <<Ночь>>",
    category:"Тумбы",
    price:6900,
    description:"Небольшая тумба с двумя ящиками.",
    image:"https://images.unsplash.com/photo-1779903726446-6f796d533d47?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:9,
    name:"Диван-кровать <<Трансформер>>",
    category:"Диваны",
    price:38900,
    description:"Удобный диван, который легко раскладывается в полноценную кровать.",
    image:"https://images.unsplash.com/photo-1708758487256-8a3a73565dc2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    id:10,
    name:"Письменный стол <<Офис>>",
    category:"Столы",
    price:12400,
    description:"Удобный стол для работы дома с полкой для системного блока.",
    image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=400&fit=crop",
},
];