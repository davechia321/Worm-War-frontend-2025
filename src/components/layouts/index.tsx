import React from 'react';
import HeaderComponent from './header';
import FooterComponent from './footer';
import { LayoutComponent } from './index.element';

const Layout = ({ children }: any) => {
  return (
    <LayoutComponent>
        <HeaderComponent />
        { children }
        {/* <FooterComponent /> */}
    </LayoutComponent>
);
};

export default Layout;
