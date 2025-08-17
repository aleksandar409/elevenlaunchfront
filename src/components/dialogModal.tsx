export default function DialogModal({ isDialogOpen, setIsDialogOpen }:{ isDialogOpen: any, setIsDialogOpen: any }) {
    const handleOutsideClick = () => {
      setIsDialogOpen(false);
    };
  
    const handleInsideClick = (event: any) => {
      event.stopPropagation(); // Prevents the event from bubbling up to the outer div
    };
  
    return (
      isDialogOpen && (
        <div
          className="fixed inset-0 flex justify-center items-center p-2 backdrop-blur-sm"
          style={{ zIndex: 1000, backgroundColor: 'rgba(38, 38, 52, 0.8)' }}
          onClick={handleOutsideClick} // Close modal on outside click
        >
          <div
            className="p-[1px] max-h-[90vh] overflow-y-auto rounded-lg w-full max-w-lg bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]"
            onClick={handleInsideClick} // Prevents closing when clicking inside
          >
            <div
              className="p-4 rounded-lg bg-[#262634]"
              onClick={handleInsideClick} // Prevents closing when clicking inside
            >
              <div className="flex flex-col items-center justify-center">
                <h2 className="text-lg text-white font-bold">How it works</h2>
                <h5 className="text-center text-white font-semibold pt-2 pb-7">
                  LaunchEleven prevents rugs by enforcing security features on all created tokens.
                  Every coin launched on LaunchEleven is subject to strict rules to protect users and
                  ensure transparency.
                </h5>
              </div>
              <div className="flex flex-col items-center justify-center gap-3">
                <p className="text-white text-center">step 1: pick a coin that you like</p>
                <p className="text-white text-center">step 2: buy the coin on the bonding curve</p>
                <p className="text-white text-center">step 3: sell is disabled until official launch to avoid early dumps</p>
                <p className="text-white text-center">step 4: wallet buys are capped to prevent whales from dominating</p>
                <p className="text-white text-center">step 5: for utility tokens, creator identity is verified</p>
                <p className="text-white text-center">step 6: once the coin hits a 85 SOL market cap, add liquidity to Raydium with 79 SOL and 20% of total supply of coins and LP burned</p>
                <p className="text-white text-center">step 7: you can claim deposited SOL if bonding curve not graduated in live time</p>
              </div>
              <div onClick={handleOutsideClick} className="w-full text-center pt-6">
                <span className="text-white text-center cursor-pointer">{"[I'm ready to pump with LaunchEleven]"}</span>
              </div>
            </div>
          </div>
        </div>
      )
    );
  }
  