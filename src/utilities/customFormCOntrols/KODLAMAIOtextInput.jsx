import { useField } from 'formik'
import React from 'react'
import { FormField, Label } from 'semantic-ui-react'

// 1. DÜZELTME: (...props) yerine ({...props}) yazdık.
export default function KODLAMAIOtextInput({ ...props }) {
    
    // useField hook'u ile Formik'in özelliklerini (onChange, value vb.) yakalıyoruz.
    const [field, meta] = useField(props)

    // console.log(field) // İstersen verileri konsoldan kontrol edebilirsin

    return (
        // 2. DÜZELTME: Semantic UI FormField yapısını kurduk
        // meta.touched (dokunuldu mu?) ve meta.error (hata var mı?) kontrolü yapıyoruz
        <FormField error={meta.touched && !!meta.error}>
            
            {/* 3. DÜZELTME: input'a hem formik özelliklerini (field) hem de senin gönderdiklerini (props) yaydık */}
            <input {...field} {...props} />
            
            {/* Hata varsa altında kırmızı etiket göster */}
            {meta.touched && !!meta.error ? (
                <Label pointing basic color="red" content={meta.error}></Label>
            ) : null}

        </FormField>
    )
}