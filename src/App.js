import React from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Stars from './components/stars/Stars';

export default function App() {
    return (
        <div className="app-shell bg-dark text-light min-vh-100 d-flex flex-column container-fluid">
            <Stars/>
            <Navbar />
            <main className="container flex-grow-1 position-relative">
                <Outlet />
            </main>
            <Footer />
            <ScrollRestoration />
        </div>
    )
}
