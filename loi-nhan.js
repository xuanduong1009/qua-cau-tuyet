// ====== SỬA LỜI NHẮN Ở ĐÂY ======
// Chỉ cần sửa chữ trong dấu nháy rồi lưu lại, không phải động vào file khác.
// {em}  = cách gọi người nhận,  {anh} = cách xưng của người gửi  ({Em}, {Anh}: viết hoa chữ đầu)

window.LOI_NHAN = {
  ten: '',            // tên người yêu, ví dụ 'Ngọc Huyền'. Để trống thì trang sẽ gọi là "em"
  nguoiGui: '',       // tên ký cuối thư. Để trống thì ký là "Anh"
  em: 'em',           // gọi người nhận là gì: 'em', 'anh', 'bé', 'vợ'...
  anh: 'anh',         // người gửi xưng là gì: 'anh', 'em', 'mình'...

  chuTrenTroi: 'Giáng sinh an lành',

  // 5 quả châu sáng trên cây. Muốn có ảnh: bỏ ảnh vào thư mục "anh" rồi ghi tên file, ví dụ anh: 'anh/1.jpg'
  quaChau: [
    { chu: 'Có những ngày mệt lắm, chỉ cần thấy tin nhắn của {em} là {anh} ổn lại.', anh: '' },
    { chu: 'Cảm ơn {em} đã kiên nhẫn với {anh}, kể cả những lúc {anh} khó chịu nhất.', anh: '' },
    { chu: '{Anh} thích nghe {em} kể chuyện. Chuyện gì cũng được, kể lại lần thứ hai cũng được.', anh: '' },
    { chu: 'Trời lạnh thì đứng sát lại đây. Giống hai người tuyết dưới gốc cây kia kìa.', anh: '' },
    { chu: 'Điều ước năm nay của {anh}: năm sau vẫn được ở cạnh {em} vào đúng tối này.', anh: '' }
  ],

  thu: [
    'Quà Giáng sinh năm nay của {anh} là một quả cầu tuyết. Bên trong có căn nhà nhỏ lúc nào cũng để đèn, một cây thông chỉ sáng khi có {em}, và hai người tuyết nắm tay nhau, chẳng đi đâu cả.',
    '{Anh} không giỏi nói mấy lời hay. Nên {anh} làm nơi này, để những gì {anh} chưa nói được thì {em} vẫn nhìn thấy.',
    'Cảm ơn {em} đã ở đây, đã cười, đã giận, rồi lại thương {anh}.',
    'Chúc {em} một Giáng sinh thật ấm. Năm sau, và nhiều năm sau nữa, mình lại cùng thắp cây thông này nhé.'
  ],

  loiKet: 'Cả thế giới nhỏ này là của {em}.',

  // Ông già Noel nhận điều ước của {em} rồi gửi về hộp thư của {anh}.
  // Lấy mã: vào web3forms.com, nhập địa chỉ mail muốn nhận, mã sẽ được gửi vào mail đó. Dán mã vào đây.
  // Để trống thì nút gửi sẽ mở tin nhắn để {em} nhắn thẳng cho {anh}.
  khoaMail: 'e9320459-d678-4c41-920a-cc40c4d89491',
  noelChao: 'Hô hô hô! {Em} ngoan lắm, ông biết mà. Nói ông nghe {em} ước gì nào.',
  noelNhan: 'Ông nhận được rồi. Ông đi lo điều ước này ngay đây!'
}
