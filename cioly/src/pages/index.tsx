import React from 'react';
import Nav from '../components/nav';
import Hero from '../components/hero';
import Features from '../components/futures';
import Contact from '../components/contact';
import Footer from '../components/footer';

const MyPage: React.FC = () => {
    return (
        <div>
            <Nav />
            <Hero />
            <Features />
            <Contact />
            <Footer />
        </div>
    );
};

export default MyPage;