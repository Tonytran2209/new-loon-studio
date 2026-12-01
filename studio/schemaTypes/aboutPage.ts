import {defineType, defineField, defineArrayMember} from 'sanity'
const label = (name: string, title: string) => defineField({name,title,type:'string',validation:r=>r.required()})
const description = defineField({name:'description',title:'Mô tả',type:'text',rows:3})
const section = (name: string, title: string) => defineField({name,title,type:'object',fields:[label('eyebrow','Nhãn section'),defineField({name:'heading',title:'Tiêu đề',type:'text',rows:2,validation:r=>r.required()}),description]})
const image = (name: string, title: string) => defineField({name,title,type:'image',options:{hotspot:true},fields:[label('alt','Mô tả ảnh (alt)')],validation:r=>r.required()})
export const aboutPage = defineType({
  name:'aboutPage',title:'Giới thiệu',type:'document',
  description:'Nội dung trang About. Layout, màu sắc và motion dùng chung UI guide của website.',
  fields:[section('intro','Giới thiệu đầu trang'),section('perspective','Our perspective'),
    defineField({name:'primaryCta',title:'CTA chính',type:'link'}),defineField({name:'secondaryCta',title:'CTA phụ',type:'link'}),
    defineField({name:'story',title:'Câu chuyện Loon',type:'object',fields:[label('heading','Thông điệp'),description]}),
    section('team','Giới thiệu đội ngũ'),
    defineField({name:'leadership',title:'Lãnh đạo',type:'array',validation:r=>r.length(2),of:[defineArrayMember({name:'leader',type:'object',fields:[label('name','Họ tên'),label('role','Chức danh'),image('portrait','Ảnh chân dung'),defineField({name:'linkedin',title:'LinkedIn cá nhân',type:'url',description:'Nút LinkedIn xuất hiện trên ảnh khi có URL.',validation:r=>r.uri({scheme:['https']}).custom(value=>!value||/^https:\/\/(www\.)?linkedin\.com\/in\/[^/?#]+\/?(?:[?#].*)?$/.test(value)?true:'Dùng URL hồ sơ https://www.linkedin.com/in/…')})],preview:{select:{title:'name',subtitle:'role',media:'portrait'}}})]}),
    section('principlesIntro','What guides us'),
    defineField({name:'principles',title:'Nguyên tắc làm việc',type:'array',validation:r=>r.length(3),of:[defineArrayMember({name:'principle',type:'object',fields:[label('title','Tiêu đề'),description],preview:{select:{title:'title'}}})]}),
    section('clientsIntro','Giới thiệu khách hàng'),
    defineField({name:'clients',title:'Logo khách hàng',type:'array',of:[defineArrayMember({name:'clientBrand',type:'object',fields:[label('name','Tên thương hiệu'),image('logo','Logo')],preview:{select:{title:'name',media:'logo'}}})]}),
    defineField({name:'seo',title:'SEO & chia sẻ',type:'seo'})
  ],preview:{prepare:()=>({title:'Giới thiệu — About Loon'})}
})
