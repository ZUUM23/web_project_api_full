import {  useState } from "react";
import "../../blocks/InfoTooltip.css"
import good from "../../images/Union.png"
import cerrar from "../../images/cerrar.png"
// import buttonX from "../../images/Close Icon.png"
function InfoTooltip({ isOpen,isSuccess, onClose }) {
    if(!isOpen){
         return null;
    }


    return ( 
        <div className="InfoTooltip">
            
            <div className="InfoTooltip__content">
                <button className="InfoTooltip__button" onClick={onClose} ></button>
                <img className="InfoTooltip__image "src={ isSuccess? good : cerrar} alt=""/>
                <p className="InfoTooltip__text">{isSuccess ? "¡Correcto! Ya estás registrado." : "Uy, algo salió mal. Por favor, inténtalo de nuevo."}</p>
                
            </div>
        </div>
     );
}

export default InfoTooltip;