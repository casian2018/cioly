import React from 'react';
import Nav from '../../components/nav';
import Products from '@/components/products';
import Footer from '../../components/footer';

export default function ProductsPage() {
    return (
        <div>
            <Nav />
            <Products/>
            <Footer />
        </div>
    );
}