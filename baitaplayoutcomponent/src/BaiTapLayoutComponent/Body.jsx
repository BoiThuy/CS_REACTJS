import React from 'react';
import Banner from './Banner';
import Item from './Item';

export default function Body() {
  return (
    <div className="container px-4 px-lg-5 my-5">
      <Banner />
      <div className="row gx-4 gx-lg-5 mt-4">
        <Item />
        <Item />
        <Item />
        <Item />
      </div>
    </div>
  );
}
