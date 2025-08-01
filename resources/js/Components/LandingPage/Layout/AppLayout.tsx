import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface Props {
    children: React.ReactNode;
}

const AppLayout: React.FC<Props> = ({ children }) => {
    return (
        <div className="font-sans relative">
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default AppLayout;
