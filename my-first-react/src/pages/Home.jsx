import "./Home.css";
import pizzafull from "../assets/pizzafull.png";
import deliveryboy from "../assets/deliveryboy.png";
import call from "../assets/call.png";
import pizza from "../assets/pizza.png";

function Home(){
    return(
        <div className="home">
            <div className="imagepart">
            <div className="rectangle"></div>
            <img src={pizzafull} alt="pizza" className="pizza"/>
            <img src={deliveryboy} alt="deliveryboy" className="deliveryboy"/>
            </div>

            <div className="home-content">
                <h3 className="head1"><span>S</span>A<span>F</span>E <span>F</span>OO<span>D</span></h3>
                <h1 className="head2">Delicious meals <br /><span className="worddeco">DELIVERED</span> fast <br />to your doorstep</h1>
                <p className="para">Enjoy your favourite meal without the wait. From local favourites to global cuisines. <br />We deliver fresh, hot food straight to doorstep </p>
                <button type="submit" className="ordernow">Order Now</button>
                <img src={call} alt="call icon" className="callicon"/>
                <button type="submit" className="call">Call</button>
            </div>

            <img src={pizza} alt="pizza" className="pizza1"/>
            <img src={pizza} alt="pizza" className="pizza2"/>

            <div className="stats">
                <div className="stats1">
                    <h2 className="count">4K+</h2>
                    <p className="content">Customers</p>
                </div>
                <div className="stats1">
                    <h2 className="count">700K+</h2>
                    <p className="content">Delivered</p>
                </div>
                <div className="stats1">
                    <h2 className="count">13K+</h2>
                    <p className="content">Rating</p>
                </div>
            </div>

<hr />

            <div className="contentpage2">
                    <h2 className="cont2title">Delicious Food <span className="span">Delivered</span> </h2>
                    <p className="cont2para">Fresh ingredients, authentic flavors and fast delivery right to your door</p>
                    <div className="quote">Take Mood Test for Food Suggestions</div>
            </div>

            <div className="items">
                <ul className="item-list">
                    <li><a href="">All</a></li>
                    <li><a href="">Burgers</a></li>
                    <li><a href="">Pizza</a></li>
                    <li><a href="">Salads</a></li>
                    <li><a href="">Mexican</a></li>
                    <li><a href="">Pasta</a></li>
                    <li><a href="">Seafood</a></li>
                    <li><a href="">Desserts</a></li>
                </ul>

                <div className="products">
                    <div className="product1">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ99CL3ZFv2IX_hhVTxMA720lPcY_265CDI9AgdZzYvfw&s=10" alt="burger" className="burgerimg"/>
                        <span className="names1">Burgers</span>
                        <h2 className="name1">Classic Burger</h2>
                        <p className="description1">Juicy chicken patty with lettuce, tomato, onion and out special sauce.</p>
                        <h2 className="price1">$12.99</h2>
                        <button type="submit" className="add1">+ Add</button>
                    </div>
                    <div className="product2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVNTvaY2pUUPZ-4ec_QyoQUeJjIkGhJHBQcNaeZsFsJw&s=10" alt="pizza" className="pizzaimg"/>
                        <span className="names2">Pizza</span>
                        <h2 className="name2">Chicken Pizza</h2>
                        <p className="description2">Fresh mozzarella, tomato sauce and basil on crispy thin crust.</p>
                        <h2 className="price2">$14.99</h2>
                        <button type="submit" className="add2">+ Add</button>
                    </div>
                    <div className="product3">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD8pfC6uvE-citUHvEli4XMTDRfRPnxcY-guXAo0RfTQ&s=10" alt="salad" className="saladimg"/>
                        <span className="names3">Salad</span>
                        <h2 className="name3">Ceasar Salad</h2>
                        <p className="description3">Crisp romaine lettuce, parmesan cheese, croutons and ceasar...</p>
                        <h2 className="price3">$9.99</h2>
                        <button type="submit" className="add3">+ Add</button>
                    </div>
                    <div className="product4">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZUB-pNbRBcshL-fEuE7OLOAUJWWe8gmdGd6c93ERrw&s=10" alt="mexican" className="mexicanimg"/>
                        <span className="names4">Mexican</span>
                        <h2 className="name4">Cchicken Tacos</h2>
                        <p className="description4">Three soft tacos with grilled chicken, salsa and fresh cilantro.</p>
                        <h2 className="price4">$11.99</h2>
                        <button type="submit" className="add4">+ Add</button>
                    </div>
                    <div className="product5">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmSZfhvioLJKins9fhInNpMIX7oQTI1WgoHjQNV5XkZg&s=10" alt="pasta" className="pastaimg"/>
                        <span className="names5">Pasta</span>
                        <h2 className="name5">Pasta Carbonara</h2>
                        <p className="description5">Creamy Italian pasta tossed in a rich, silky sauce with Parmesan cheese, crispy bacon.</p>
                        <h2 className="price5">$15.99</h2>
                        <button type="submit" className="add5">+ Add</button>
                    </div>
                    <div className="product6">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk9hxfpqjsBoSZBMMFT5IuG9pqVzJzRzrnC6wbqw6b-w&s=10" alt="seafood" className="seafoodimg"/>
                        <span className="names6">Seafood</span>
                        <h2 className="name6">Prawn Gravy</h2>
                        <p className="description6">Tender prawns cooked in spicy masala with rich spices and fresh herbs.</p>
                        <h2 className="price6">$20.99</h2>
                        <button type="submit" className="add6">+ Add</button>
                    </div>
                    <div className="product7">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Lnix-ALeN6OM_0HTGGFi0IJ99HvSOmhqS76En7qPWA&s=10" alt="desserts" className="dessertimg"/>
                        <span className="names7">Desserts</span>
                        <h2 className="name7">Fluffy Cream Cake</h2>
                        <p className="description7">Soft, fluffy cheesecake with rich cream cheese and a smooth, creamy texture.</p>
                        <h2 className="price7">$15.99</h2>
                        <button type="submit" className="add7">+ Add</button>
                    </div>
                    <div className="product8">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKkRYk7Ec0vU8IMp_raf0h_5Q-MXc9OvVRvMuWpD9ENw&s=10" alt="seafood" className="seaimg"/>
                        <span className="names8">Seafood</span>
                        <h2 className="name8">Fish Fry</h2>
                        <p className="description8">Crispy, golden-fried fish marinated with aromatic spices and herbs for a delicious, flavorful bite.</p>
                        <h2 className="price8">$18.99</h2>
                        <button type="submit" className="add8">+ Add</button>
                    </div>
                    
                    <div className="product1">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ99CL3ZFv2IX_hhVTxMA720lPcY_265CDI9AgdZzYvfw&s=10" alt="burger" className="burgerimg"/>
                        <span className="names1">Burgers</span>
                        <h2 className="name1">Classic Burger</h2>
                        <p className="description1">Juicy chicken patty with lettuce, tomato, onion and out special sauce.</p>
                        <h2 className="price1">$12.99</h2>
                        <button type="submit" className="add1">+ Add</button>
                    </div>
                    <div className="product2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVNTvaY2pUUPZ-4ec_QyoQUeJjIkGhJHBQcNaeZsFsJw&s=10" alt="pizza" className="pizzaimg"/>
                        <span className="names2">Pizza</span>
                        <h2 className="name2">Chicken Pizza</h2>
                        <p className="description2">Fresh mozzarella, tomato sauce and basil on crispy thin crust.</p>
                        <h2 className="price2">$14.99</h2>
                        <button type="submit" className="add2">+ Add</button>
                    </div>
                    <div className="product3">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD8pfC6uvE-citUHvEli4XMTDRfRPnxcY-guXAo0RfTQ&s=10" alt="salad" className="saladimg"/>
                        <span className="names3">Salad</span>
                        <h2 className="name3">Ceasar Salad</h2>
                        <p className="description3">Crisp romaine lettuce, parmesan cheese, croutons and ceasar...</p>
                        <h2 className="price3">$9.99</h2>
                        <button type="submit" className="add3">+ Add</button>
                    </div>
                    <div className="product4">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZUB-pNbRBcshL-fEuE7OLOAUJWWe8gmdGd6c93ERrw&s=10" alt="mexican" className="mexicanimg"/>
                        <span className="names4">Mexican</span>
                        <h2 className="name4">Cchicken Tacos</h2>
                        <p className="description4">Three soft tacos with grilled chicken, salsa and fresh cilantro.</p>
                        <h2 className="price4">$11.99</h2>
                        <button type="submit" className="add4">+ Add</button>
                    </div>
                    <div className="product5">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmSZfhvioLJKins9fhInNpMIX7oQTI1WgoHjQNV5XkZg&s=10" alt="pasta" className="pastaimg"/>
                        <span className="names5">Pasta</span>
                        <h2 className="name5">Pasta Carbonara</h2>
                        <p className="description5">Creamy Italian pasta tossed in a rich, silky sauce with Parmesan cheese, crispy bacon.</p>
                        <h2 className="price5">$15.99</h2>
                        <button type="submit" className="add5">+ Add</button>
                    </div>
                    <div className="product6">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk9hxfpqjsBoSZBMMFT5IuG9pqVzJzRzrnC6wbqw6b-w&s=10" alt="seafood" className="seafoodimg"/>
                        <span className="names6">Seafood</span>
                        <h2 className="name6">Prawn Gravy</h2>
                        <p className="description6">Tender prawns cooked in spicy masala with rich spices and fresh herbs.</p>
                        <h2 className="price6">$20.99</h2>
                        <button type="submit" className="add6">+ Add</button>
                    </div>
                    <div className="product7">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Lnix-ALeN6OM_0HTGGFi0IJ99HvSOmhqS76En7qPWA&s=10" alt="desserts" className="dessertimg"/>
                        <span className="names7">Desserts</span>
                        <h2 className="name7">Fluffy Cream Cake</h2>
                        <p className="description7">Soft, fluffy cheesecake with rich cream cheese and a smooth, creamy texture.</p>
                        <h2 className="price7">$15.99</h2>
                        <button type="submit" className="add7">+ Add</button>
                    </div>
                    <div className="product8">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKkRYk7Ec0vU8IMp_raf0h_5Q-MXc9OvVRvMuWpD9ENw&s=10" alt="seafood" className="seaimg"/>
                        <span className="names8">Seafood</span>
                        <h2 className="name8">Fish Fry</h2>
                        <p className="description8">Crispy, golden-fried fish marinated with aromatic spices and herbs for a delicious, flavorful bite.</p>
                        <h2 className="price8">$18.99</h2>
                        <button type="submit" className="add8">+ Add</button>
                    </div>
                    
                    <div className="product1">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ99CL3ZFv2IX_hhVTxMA720lPcY_265CDI9AgdZzYvfw&s=10" alt="burger" className="burgerimg"/>
                        <span className="names1">Burgers</span>
                        <h2 className="name1">Classic Burger</h2>
                        <p className="description1">Juicy chicken patty with lettuce, tomato, onion and out special sauce.</p>
                        <h2 className="price1">$12.99</h2>
                        <button type="submit" className="add1">+ Add</button>
                    </div>
                    <div className="product2">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVNTvaY2pUUPZ-4ec_QyoQUeJjIkGhJHBQcNaeZsFsJw&s=10" alt="pizza" className="pizzaimg"/>
                        <span className="names2">Pizza</span>
                        <h2 className="name2">Chicken Pizza</h2>
                        <p className="description2">Fresh mozzarella, tomato sauce and basil on crispy thin crust.</p>
                        <h2 className="price2">$14.99</h2>
                        <button type="submit" className="add2">+ Add</button>
                    </div>
                    <div className="product3">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD8pfC6uvE-citUHvEli4XMTDRfRPnxcY-guXAo0RfTQ&s=10" alt="salad" className="saladimg"/>
                        <span className="names3">Salad</span>
                        <h2 className="name3">Ceasar Salad</h2>
                        <p className="description3">Crisp romaine lettuce, parmesan cheese, croutons and ceasar...</p>
                        <h2 className="price3">$9.99</h2>
                        <button type="submit" className="add3">+ Add</button>
                    </div>
                    <div className="product4">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZUB-pNbRBcshL-fEuE7OLOAUJWWe8gmdGd6c93ERrw&s=10" alt="mexican" className="mexicanimg"/>
                        <span className="names4">Mexican</span>
                        <h2 className="name4">Cchicken Tacos</h2>
                        <p className="description4">Three soft tacos with grilled chicken, salsa and fresh cilantro.</p>
                        <h2 className="price4">$11.99</h2>
                        <button type="submit" className="add4">+ Add</button>
                    </div>
                    <div className="product5">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmSZfhvioLJKins9fhInNpMIX7oQTI1WgoHjQNV5XkZg&s=10" alt="pasta" className="pastaimg"/>
                        <span className="names5">Pasta</span>
                        <h2 className="name5">Pasta Carbonara</h2>
                        <p className="description5">Creamy Italian pasta tossed in a rich, silky sauce with Parmesan cheese, crispy bacon.</p>
                        <h2 className="price5">$15.99</h2>
                        <button type="submit" className="add5">+ Add</button>
                    </div>
                    <div className="product6">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk9hxfpqjsBoSZBMMFT5IuG9pqVzJzRzrnC6wbqw6b-w&s=10" alt="seafood" className="seafoodimg"/>
                        <span className="names6">Seafood</span>
                        <h2 className="name6">Prawn Gravy</h2>
                        <p className="description6">Tender prawns cooked in spicy masala with rich spices and fresh herbs.</p>
                        <h2 className="price6">$20.99</h2>
                        <button type="submit" className="add6">+ Add</button>
                    </div>
                    <div className="product7">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Lnix-ALeN6OM_0HTGGFi0IJ99HvSOmhqS76En7qPWA&s=10" alt="desserts" className="dessertimg"/>
                        <span className="names7">Desserts</span>
                        <h2 className="name7">Fluffy Cream Cake</h2>
                        <p className="description7">Soft, fluffy cheesecake with rich cream cheese and a smooth, creamy texture.</p>
                        <h2 className="price7">$15.99</h2>
                        <button type="submit" className="add7">+ Add</button>
                    </div>
                    <div className="product8">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKkRYk7Ec0vU8IMp_raf0h_5Q-MXc9OvVRvMuWpD9ENw&s=10" alt="seafood" className="seaimg"/>
                        <span className="names8">Seafood</span>
                        <h2 className="name8">Fish Fry</h2>
                        <p className="description8">Crispy, golden-fried fish marinated with aromatic spices and herbs for a delicious, flavorful bite.</p>
                        <h2 className="price8">$18.99</h2>
                        <button type="submit" className="add8">+ Add</button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Home;