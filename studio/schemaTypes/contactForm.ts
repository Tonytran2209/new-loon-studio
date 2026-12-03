import {defineType,defineField,defineArrayMember} from 'sanity'
export const contactForm=defineType({name:'contactForm',title:'Mẫu form liên hệ',type:'document',fields:[
 defineField({name:'title',title:'Tên mẫu',type:'string',validation:r=>r.required().max(100)}),
 defineField({name:'enabled',title:'Cho phép sử dụng',type:'boolean',initialValue:true}),
 defineField({name:'submitLabel',title:'Nội dung nút gửi',type:'string',initialValue:'Send enquiry',validation:r=>r.required().max(60)}),
 defineField({name:'note',title:'Ghi chú dưới form',type:'text',rows:2,validation:r=>r.max(400)}),
 defineField({name:'successTitle',title:'Tiêu đề gửi thành công',type:'string',initialValue:'Thank you for reaching out.',validation:r=>r.max(120)}),
 defineField({name:'successMessage',title:'Thông báo gửi thành công',type:'text',rows:2,validation:r=>r.max(500)}),
 defineField({name:'fields',title:'Các trường — kéo để sắp xếp',type:'array',validation:r=>r.required().min(1).max(20).custom((items:any[] | undefined)=>{const enabled=(items||[]).filter(x=>!x.hidden);return enabled.some(x=>x.name==='email'&&x.type==='email'&&x.required)&&new Set(enabled.map(x=>x.name)).size===enabled.length?true:'Cần trường email (mã email, loại email, bắt buộc, không ẩn); mã trường không được trùng.'}),of:[defineArrayMember({type:'object',name:'contactField',fields:[
 defineField({name:'name',title:'Mã trường',description:'Chữ Latin không dấu, bắt đầu bằng chữ thường. Giữ email để nhận phản hồi; name/service/message dùng cho tóm tắt.',type:'string',validation:r=>r.required().regex(/^[a-z][a-zA-Z0-9_]{0,39}$/).custom(v=>['constructor','prototype','website','requestId','formId','formVersion'].includes(v||'')?'Mã được dành riêng':true)}),
 defineField({name:'type',title:'Loại trường',type:'string',options:{list:[{title:'Văn bản',value:'text'},{title:'Email',value:'email'},{title:'Điện thoại',value:'tel'},{title:'Nội dung dài',value:'textarea'},{title:'Danh sách chọn',value:'select'},{title:'Checkbox',value:'checkbox'}]},initialValue:'text',validation:r=>r.required()}),
 defineField({name:'label',title:'Nhãn',type:'string',validation:r=>r.required().max(120)}),
 defineField({name:'placeholder',title:'Placeholder',type:'string',validation:r=>r.max(200)}),
 defineField({name:'description',title:'Hướng dẫn nhập',type:'string',validation:r=>r.max(400)}),
 defineField({name:'required',title:'Bắt buộc',type:'boolean',initialValue:false}),defineField({name:'hidden',title:'Ẩn trường',type:'boolean',initialValue:false}),
 defineField({name:'width',title:'Độ rộng desktop',type:'string',options:{list:[{title:'Toàn hàng',value:'full'},{title:'Nửa hàng',value:'half'}]},initialValue:'full'}),
 defineField({name:'minLength',title:'Ký tự tối thiểu',type:'number',validation:r=>r.integer().min(0).max(3000)}),defineField({name:'maxLength',title:'Ký tự tối đa',description:'Tối đa 3000 với textarea, 254 với input.',type:'number',validation:r=>r.integer().min(1).max(3000)}),
 defineField({name:'options',title:'Lựa chọn dropdown',type:'array',of:[{type:'string'}],hidden:({parent})=>parent?.type!=='select',validation:r=>r.max(30).unique().custom((v,ctx)=>{const p=ctx.parent as {type?:string};return p?.type==='select'&&(!v||v.length===0)?'Thêm ít nhất một lựa chọn':true})})],preview:{select:{title:'label',subtitle:'type'}}})]})],preview:{select:{title:'title'}}})
