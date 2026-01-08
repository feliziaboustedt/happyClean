export const RecensionSlider = () => {
    return(<>
<div className="rounded-md p-4 flex justify-center items-center bg-[#ffedd4] shadow-md">
  {/* Scrollbar-container */}
  <div className="flex gap-4 overflow-x-auto p-2 scrollbar-none italic">
    <div className="flex-none w-60 h-60 bg-red-800 rounded-lg overflow-hidden p-4 flex items-center justify-center">
      <p className="text-yellow-50 text-center">"Att skapa en städrutin med tidsestimering är en game changer!"</p>
    </div>
    <div className="flex-none w-60 h-60 bg-red-800 rounded-lg overflow-hidden p-4 flex items-center justify-center">
      <p className="text-yellow-50 text-center">"Städspelet har hjälp mina barn att förstå att städning inte behöver vara tråkigt!"</p>
    </div>
    <div className="flex-none w-60 h-60 bg-red-800 rounded-lg overflow-hidden p-4 flex items-center justify-center">
      <p className="text-yellow-50 text-center">"Att använda mikrofiberdukar har verkligen gjort skillnad i vår städning!"</p>
    </div>
    <div className="flex-none w-60 h-60 bg-red-800 rounded-lg overflow-hidden p-4 flex items-center justify-center">
      <p className="text-yellow-50 text-center">"Älskar upplägget att kombinera städning med musik, det gör verkligen städningen roligare!"</p>
    </div>
  </div>
</div>
    </>)
}
