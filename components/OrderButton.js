'use client';


export default function OrderButton({soldOut = false, onOrder}) {

    return (
        <button className="order-btn" onClick={onOrder} disabled={soldOut}>
            {soldOut ? '품절' : '담기'}
        </button>
    );
}



