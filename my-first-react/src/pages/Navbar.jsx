import './Navbar.css';

function Navbar(){
    return(
        <div>
            <nav id="nav">
                <h1 id='title'><span id='clr'>Bite</span> Bliss</h1>
                <ul id="list">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contacts</a></li>
                </ul>
                <button type='submit' id='ordernow'>Order Now</button>
            </nav>
        </div>       
    );
}
export default Navbar;