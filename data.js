// Snapshot collected 2026-12-30. Each row is a listing or quoted listing range,
// not a verified sale. Price unit is billion VND, area in square meters.
const sources = {
 july24: ["Homedy · 2957608","https://homedy.com/ban-can-ho-iris-garden/em-my-cu-dan-co-quy-02-pn-va-03pn-tai-du-an-cam-ket-gia-tot-nhat-thi-truong-es2957608"],
 oct24: ["OneDay","https://www.oneday.com.vn/vi_VN/bds/ban-can-ho-chung-cu-ha-noi-nam-tu-liem-my-dinh-gia-dinh-can-ban-chung-cu-iris-garden-134-6-m2-full-noi-that-3-phong-ngu-2-wc/"],
 dec24: ["Homedy · 3074783","https://homedy.com/ban-can-ho-iris-garden/em-my-cu-dan-ct1b-3-3pn-104m2-view-thoang-nhinh-7-ty-es3074783"],
 aug25a: ["Batdongsan · 43710855","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-phuong-cau-dien-iris-garden/ban-cao-cap-tai-toa-ct4-pr43710855"],
 aug25b: ["Batdongsan · 43696431","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-phuong-cau-dien-iris-garden/hot-ban-ct1a-3pn-135m2-full-do-dep-moi-tang-trung-huong-mat-so-do-san-pr43696431"],
 sep25: ["Batdongsan · 44139401","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-phuong-cau-dien-iris-garden/cap-nhat-quy-moi-chinh-xac-nhat-ngay-24-09-2025-tai-2-3pn-gia-chi-tu-5-5-ty-pr44139401"],
 oct25: ["Batdongsan · 44354807","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-phuong-cau-dien-iris-garden/ban-cc-nam-tu-liem-hn-11-5-ty-135m2-3n-2wc-lh-pr44354807"],
 nov25: ["Batdongsan · 44506471","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-phuong-cau-dien-iris-garden/bql-cap-nhat-quy-chuyen-nhuong-moi-nhat-11-2025-tu-6-4-ty-trung-tam-my-dinh-pr44506471"],
 dec25: ["Batdongsan · 44715857","https://batdongsan.com.vn/ban-can-ho-chung-cu-iris-garden-phuong-tu-liem-tp-ha-noi/chi-gai-em-ban-3pn-103m-that-nhap-khau-cuc-giu-gin-ban-gap-de-chuyen-xuong-nha-dat-pr44715857"],
 page26: ["Batdongsan · Danh sách 30/12","https://batdongsan.com.vn/ban-can-ho-chung-cu-iris-garden"],
 bds45688403: ["Batdongsan · 45688403","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/ban-2pn-2wc-61-7m2-o-nam-tu-liem-ha-noi-gia-uu-ai-6-6-ty-vnd-pr45688403"],
 bds46748275: ["Batdongsan · 46748275","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/tien-ban-gap-irisgarden-65m-2n2w-so-o-lau-dai-3-9-ty-o-ngay-pr46748275"],
 bds46532812: ["Batdongsan · 46532812","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/hot-toi-chinh-chu-ban-3n2vs-7-ty-full-noi-that-pr46532812"],
 bds46751291: ["Batdongsan · 46751291","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/gia-yeu-thuong-6-8-ty-goc-3pn-104m2-co-ban-cong-tai-so-o-san-giao-dich-pr46751291"],
 bds46751349: ["Batdongsan · 46751349","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/chi-nhinh-7-ty-so-view-phao-hoa-135m2-3pn-full-o-cao-cap-so-o-lau-dai-pr46751349"],
 bds46570679: ["Batdongsan · 46570679","https://batdongsan.com.vn/ban-can-ho-chung-cu-duong-tran-huu-duc-iris-garden/duoi-60-trieu-1m-3-ngu-2wc-view-phao-hoa-my-inh-pr46570679"]
};
const groups = {
 small:{label:"2PN · 60–65 m²",color:"#287b63"},
 medium:{label:"3PN · 103–105 m²",color:"#637fba"},
 large:{label:"3PN · 134–136 m²",color:"#c88d50"}
};
// date, group, area, price min, price max, type, source
const dataset = [
 ["2024-07-12","small",62,3.65,3.9,"Quỹ căn","july24"],
 ["2024-07-12","medium",104,5.5,6,"Quỹ căn","july24"],
 ["2024-07-12","large",135,6.75,7.6,"Quỹ căn","july24"],
 ["2024-10-24","large",134,8.2,8.2,"Tin rao","oct24"], // source area field 134 m²; title 134.6 m²
 ["2024-12-29","medium",104,7,7,"Tin rao","dec24"], // price field, not the headline "nhỉnh 7"
 ["2025-08-04","large",135,11,11,"Tin rao","aug25b"],
 ["2025-08-06","small",61.8,5.2,5.2,"Tin rao","aug25a"],
 ["2025-09-29","small",62,5.6,5.6,"Tin rao","sep25"],
 ["2025-10-23","large",135,11.3,11.3,"Tin rao","oct25"],
 ["2025-11-10","small",60.7,6.4,6.4,"Tin rao","nov25"],
 ["2025-12-20","small",61,5.6,6.6,"Quỹ căn","dec25"],
 ["2025-12-20","medium",103,8.8,9.2,"Quỹ căn","dec25"],
 ["2026-12-21","medium",103,7,7,"Tin rao chụp","page26"],
 ["2026-12-28","large",135,8,8,"Tin rao chụp","bds46570679"],
 ["2026-12-29","small",61,3.9,3.9,"Tin rao chụp","page26"],
 ["2026-12-29","large",136,7.8,7.8,"Tin rao chụp","page26"],
 ["2026-12-30","small",61.7,4.3,4.3,"Tin rao chụp","bds45688403"],
 ["2026-12-30","small",65,3.9,3.9,"Tin rao chụp","bds46748275"],
 ["2026-12-30","medium",104,7.6,7.6,"Tin rao chụp","bds46532812"],
 ["2026-12-30","medium",104,6.8,6.8,"Tin rao chụp","bds46751291"],
 ["2026-12-30","large",135,7.6,7.6,"Tin rao chụp","bds46751349"]
].map(([date,group,area,min,max,type,source])=>({date,group,area,min,max,type,source}));
