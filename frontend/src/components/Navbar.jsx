import React, { useEffect, useState} from 'react';
import {Link, NavLink, useNavigate} from "react-router-dom";
import { navbarStyles } from '../assets/dummyStyles';
import { Award, LogIn, LogOut, Menu, X } from 'lucide-react';
const Navbar = (logoSrc) => {

    const navigate = useNavigate();
    const [loggedIn, setLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
//useEffect hook to show the login state change
useEffect(() => {
    try {
        const u = localStorage.getItem("authToken");
        setLoggedIn(!!u);
        } catch (e) {
        setLoggedIn(false);
        }

        const handler = (ev) => {
        const detailUser = ev?.detail?.user ?? null;
        setLoggedIn(!!detailUser);
        };
        window.addEventListener("authChanged", handler);

        return () => window.removeEventListener("authChanged", handler);
    }, []);

    //Logout
const handleLogout = () => {
    try {
    localStorage.removeItem('authToken');
    localStorage.clear();
    }

    catch (e) {
        //ignore all the error

    }
    window.dispatchEvent(
        new CustomEvent("authChanged", { detail: { user: null}})
    );
    setMenuOpen(false);
    try{
        navigate('/login');
    } catch (e) {
        window.location.href = "/login";
    }
};
    return (
        <nav className={navbarStyles.nav}>
            <div
                style={{
                    backgroundImage: navbarStyles.decorativePattternBackground,
                }}
                className={navbarStyles.decorativePattern}
                ></div>
                <div className={navbarStyles.bubble1}></div>
                <div className={navbarStyles.bubble2}></div>
                <div className={navbarStyles.bubble3}></div>

                <div className={navbarStyles.container}>
                    <div className={navbarStyles.logoContainer}>
                        <Link to="/" className={navbarStyles.logoButton}>
            <div className={navbarStyles.logoInner}>
                <img
                    src={
                    logoSrc ||
                    "https://www.bing.com/images/search?view=detailV2&ccid=fZEuTe1E&id=A6F9F2CF9B4020813D4520C6C80A21E21ED95F0F&thid=OIP.fZEuTe1EjjS6Yo1hyrmkzQHaDt&mediaurl=https%3a%2f%2fcdn.pixabay.com%2fphoto%2f2017%2f02%2f11%2f22%2f38%2fquiz-2058883__480.png&exph=480&expw=960&q=quiz+images&FORM=IRPRST&ck=893FFEFE6286A0424D384494A044F19A&selectedIndex=3&itb=1&ajaxhist=0&ajaxserp=0"
                    }
                    alt="Lucky"
                    className={navbarStyles.logoImage}
                />
                </div>
            </Link>
                    </div>
                    <div className={navbarStyles.titleContainer}>
                        <div className={navbarStyles.titleBackground}>
                            <h1 className={navbarStyles.titleText}>Lucky Quiz Application</h1>

                        </div>

                    </div>
                    <div className={navbarStyles.desktopButtonsContainer}>
                        <div className={navbarStyles.spacer}></div>
                        <NavLink to='/result' className={navbarStyles.resultsButton}>
                        <Award className={navbarStyles.buttonIcon}/>
                        My Result
                        </NavLink>
                        {loggedIn ?(
                            <button 
                                onClick={handleLogout} 
                                className={navbarStyles.logoutButton}>
                                <LogOut className={navbarStyles.buttonIcon}/>
                                Logout
                            </button>
                        ):(
                            <NavLink to='/login' className={navbarStyles.loginButton} >
                                <LogIn className={navbarStyles.buttonIcon} />
                                Login
                            </NavLink>
                        )}

                    </div>
                    <div className={navbarStyles.mobileMenuContainer}>
                        <button 
                            onClick={() => setMenuOpen((s) => !s)} 
                            className={navbarStyles.menuToggleButton}>
                            {menuOpen ? (
                                <X className={navbarStyles.menuIcon}/>
                            ): (
                                <Menu className={navbarStyles.menuIcon}/>
                            )}
                        </button>
                        {menuOpen && (
                            <div className={navbarStyles.mobileMenuPanel}>
                                <ul className={navbarStyles.mobileMenuList}>
                                    <li>
                                        <NavLink to='/result' className={navbarStyles.mobileMenuItem} onClick={() => setMenuOpen(false)}>
                                        <Award className={navbarStyles.mobileMenuIcon}/>
                                        My result
                                        </NavLink>
                                    </li>
                                    {loggedIn ?(
                                        <li>
                                            <button type="button" onClick={handleLogout} className={navbarStyles.mobileMenuItem}>
                                                <LogOut className={navbarStyles.mobileMenuIcon}/>
                                                Logout

                                            </button>
                                        </li>
                                    ):(
                                        <li>
                                            <NavLink to='/login' className={navbarStyles.mobileMenuItem}
                                                onClick={() => setMenuOpen(false)}>
                                                    <LogIn className={navbarStyles.mobileMenuIcon}/>
                                                    Login

                                            </NavLink>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>

                </div>
            <style>{navbarStyles.animations}</style>
        </nav>
    );
};

export default Navbar;
