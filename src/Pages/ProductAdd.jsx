import React from 'react'
import { Formik, Form } from 'formik'
import * as Yup from "yup";
import { Button } from 'semantic-ui-react';

// DÜZELTME BURADA YAPILDI:
// Klasörün adı 'customFormCOntrols' olduğu için adresi buna uydurdum (Büyük O harfi ile).
import KODLAMAIOtextInput from '../utilities/customFormCOntrols/KODLAMAIOtextInput';

export default function ProductAdd() {
    
    const initialValues = { 
        productName: "", 
        unitPrice: 10, 
        unitsInStock: 0, 
        quantityPerUnit: "" 
    }

    const schema = Yup.object({
        productName: Yup.string().required("Ürün adı zorunlu"),
        
        unitPrice: Yup.number().required("Ürün fiyatı zorunludur"), 
        
        unitsInStock: Yup.number()
            .required("Stok adedi zorunludur")
            .min(0, "Stok adedi 0'dan az olamaz"),
        
        quantityPerUnit: Yup.string()
            .required("Birim açıklaması zorunludur")
    })

    return (
        <div>
            <Formik
                initialValues={initialValues}
                validationSchema={schema}
                onSubmit={(values) => {
                    console.log(values)
                }}
            >
                <Form className="ui form">
                    
                    <KODLAMAIOtextInput name="productName" placeholder="Ürün Adı" />
                    
                    <KODLAMAIOtextInput name="unitPrice" placeholder="Ürün Fiyatı" />

                    <KODLAMAIOtextInput name="unitsInStock" placeholder="Stok Adedi" />
                    
                    <KODLAMAIOtextInput name="quantityPerUnit" placeholder="Birim Açıklaması" />

                    <Button color="green" type="submit">Ekle</Button>
                </Form>
            </Formik>
        </div>
    )
}