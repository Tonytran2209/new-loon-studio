import {defineType,defineField} from 'sanity'
export const contactSettings=defineType({name:'contactSettings',title:'Thông báo liên hệ',type:'document',liveEdit:true,fields:[
 defineField({name:'enabled',title:'Bật nhận liên hệ',type:'boolean',initialValue:true}),
 defineField({name:'recipient',title:'Email nhận thông báo',type:'string',validation:r=>r.required().email()}),
 defineField({name:'subject',title:'Tiêu đề email',type:'string',description:'Hỗ trợ {{name}} và {{service}}.',validation:r=>r.required().max(200)}),
 defineField({name:'introduction',title:'Lời mở đầu email',type:'text',description:'Hỗ trợ {{name}} và {{service}}. Thông tin form được tự động thêm bên dưới.',validation:r=>r.required().max(1000)})],preview:{prepare:()=>({title:'Cấu hình email liên hệ'})}})
export const contactSubmission=defineType({name:'contactSubmission',title:'Yêu cầu liên hệ',type:'document',liveEdit:true,fields:[
 ...['name','email','service'].map(name=>defineField({name,title:{name:'Họ tên',email:'Email',service:'Dịch vụ'}[name],type:'string',readOnly:true})),
 defineField({name:'message',title:'Nội dung',type:'text',readOnly:true}),
 defineField({name:'receivedAt',title:'Thời gian nhận',type:'datetime',readOnly:true}),
 defineField({name:'status',title:'Xử lý',type:'string',options:{list:[{title:'Mới',value:'new'},{title:'Đang xử lý',value:'reviewing'},{title:'Đã xử lý',value:'done'}]}}),
 ...['notificationStatus','notificationId','notifiedAt','payloadHash','rateKey'].map(name=>defineField({name,type:'string',readOnly:true,hidden:['payloadHash','rateKey'].includes(name)}))],preview:{select:{title:'name',subtitle:'service'}},orderings:[{title:'Mới nhất',name:'newest',by:[{field:'receivedAt',direction:'desc'}]}]})
