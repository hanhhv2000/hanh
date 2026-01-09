import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
// import { XacnhanComponent } from 'app/utilities/modal/xacnhan/xacnhan.component';
// import { ShareDataService } from 'share-data.service';
import { XacnhanComponent } from '../xacnhan/xacnhan.component';
import { Router } from '@angular/router';
import { ShareDataService } from '../../../services/share-data.service';
import { AuthService } from '../../../services/auth.service';
import { ApiService } from '../../../services/api.service';
// import { AuthService } from 'app/services/auth.service';
// import axios from 'axios';
// declare var window
const CACHE_USER_INFO = 'userInfo';
@Component({
  selector: 'app-dieukhoan',
  templateUrl: './dieukhoan.component.html',
  styleUrls: ['./dieukhoan.component.css']
})
export class DieukhoanComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm!: ClrForm;
  @ViewChild('xacnhanApp') xacnhanApp!: XacnhanComponent;
  @Output() xacnhan = new EventEmitter<any>();
  @Output() dieukhoanOK = new EventEmitter<any>();

  modal: boolean = false;
  ten: string = '';
  title: string = '';
  isReview: boolean = false;
  description: string = '';
  selected: boolean = false;
  signUpForm: FormGroup;
  constructor(private fb: FormBuilder, private ser: ShareDataService, private router: Router,private api:ApiService,
    private cache: AuthService) {
    this.signUpForm = this.fb.group({
      chk: [false, [Validators.requiredTrue]],
    });
  }

  ngOnInit(): void {
    this.description = "abc";
  }
  public open(tam: any) {
    this.modal = true;
    if (tam) {
      this.title = tam.title;
      this.isReview = tam.isReview;
    }
  }
  submit() {
    this.clrForm.markAsTouched();
    if (!this.signUpForm.valid) {
      this.modal = true;
      this.ser.showInfo("Chưa chọn đồng ý điều khoản!");
      return;
    } else {
      this.dieukhoanOK.emit(true);
      this.modal = false;
    }
  }
  btnNotOK_Click() {
    this.dieukhoanOK.emit(false);
    this.modal = false;
  }
  onChangeCheck() {
    this.selected = !this.selected;
  }
  revertAgreement_Click() {
    const tam = { Name: this.title }
    this.xacnhanApp.open(tam);

  }
  onDeleteConfirm(e: any) {
    this.isReview = true;
    this.modal = false;
    this.processDieukhoan(false);

  };
  async processDieukhoan(dieukhoan: boolean) {
    try {
      const res = await this.api.Dieukhoandichvu(dieukhoan);
       if (!res?.data?.is_accept) {
        this.cache.clearCache();
        this.ser.showInfo('Đã huỷ bỏ điều khoản dịch vụ');
        this.router.navigate(['/login']);
      }

    }
    catch (er: any) {
      this.ser.showError('Lỗi: ' + (er?.message || er));
    }
  }

  dieuKhoan = `
  <p><strong>ĐIỀU KHOẢN SỬ DỤNG DỊCH VỤ AICAM</strong>&nbsp;(sau đ&acirc;y gọi tắt l&agrave; &ldquo;<strong>Điều Khoản Sử Dụng Dịch Vụ</strong>&rdquo;) n&agrave;y quy định c&aacute;c quyền v&agrave; nghĩa vụ của Người Sử Dụng với tư c&aacute;ch l&agrave; Kh&aacute;ch H&agrave;ng, khi sử dụng Dịch Vụ do VNPT cung cấp. &nbsp;</p>
<p>B&ecirc;n cạnh Điều Khoản Sử Dụng Dịch Vụ n&agrave;y, VNPT cũng ban h&agrave;nh&nbsp;k&egrave;m theo Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu c&aacute; nh&acirc;n của kh&aacute;ch h&agrave;ng. Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu c&aacute; nh&acirc;n của&nbsp;Kh&aacute;ch H&agrave;ng l&agrave; một phần kh&ocirc;ng t&aacute;ch rời của Điều Khoản Sử Dụng Dịch Vụ n&agrave;y, Kh&aacute;ch H&agrave;ng cần đọc, hiểu v&agrave; chấp thuận Điều Khoản Sử Dụng Dịch Vụ v&agrave; Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu c&aacute; nh&acirc;n của Kh&aacute;ch H&agrave;ng trước khi sử dụng Dịch Vụ AICAM.</p>
<ul>
<li><strong>Giải th&iacute;ch từ ngữ</strong></li>
</ul>
<p>1.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&ldquo;<strong>Dịch vụ AICAM&rdquo; : </strong>Hệ thống AI Camera Gi&aacute;m s&aacute;t An ninh v&agrave; Giao th&ocirc;ngl&agrave; dịch vụcung cấp việc gi&aacute;m s&aacute;t v&agrave; quản l&yacute; An ninh v&agrave; Giao th&ocirc;ng nhằm g&oacute;p phần n&acirc;ng cao chất lượng c&ocirc;ng t&aacute;c trật tự giao th&ocirc;ng, bảo đảm an to&agrave;n giao th&ocirc;ng, quản l&yacute; v&agrave; điều h&agrave;nh tốt phương tiện tham gia giao th&ocirc;ng. Gi&aacute;m s&aacute;t t&igrave;nh h&igrave;nh an ninh, bảo đảm an ninh, trật tự; tạo nếp sống văn minh đ&ocirc; thị, tu&acirc;n thủ ph&aacute;p luật; n&acirc;ng cao năng lực gi&aacute;m s&aacute;t, quản l&yacute; địa b&agrave;n để l&agrave;m tốt c&ocirc;ng t&aacute;c ph&ograve;ng ngừa, đấu tranh chống tội phạm; kịp thời ph&aacute;t hiện, xử l&yacute; những h&agrave;nh vi vi phạm ph&aacute;p luật; phục vụ đắc lực sự nghiệp ph&aacute;t triển kinh tế - x&atilde; hội, g&oacute;p phần n&acirc;ng cao chất lượng cuộc sống cho người d&acirc;n tr&ecirc;n địa b&agrave;n v&agrave; c&aacute;c khu vực l&acirc;n cận.</p>
<p>1.2.&nbsp;&nbsp;&nbsp;&nbsp;&ldquo;<strong>T&agrave;i Khoản dịch vụ AICAM</strong>&rdquo; l&agrave; t&agrave;i khoản điện tử được c&agrave;i đặt,cấp ph&aacute;t v&agrave; ph&acirc;n quyền tr&ecirc;n hệ thống của Kh&aacute;ch H&agrave;ngđể truy cập, thao t&aacute;c tr&ecirc;n hệ thống.</p>
<p>1.3.&nbsp;&nbsp;&nbsp;&nbsp;&ldquo;<strong>Dịch Vụ</strong>&rdquo; l&agrave; dịch vụ AICAM.</p>
<p>1.4.&nbsp;&nbsp;&nbsp;&nbsp;&ldquo;<strong>Kh&aacute;ch H&agrave;ng</strong>&rdquo; l&agrave; người sử dụng sử dụng c&aacute;c Dịch Vụ AICAM.</p>
<p>1.5.&nbsp;&nbsp;&nbsp;&nbsp;&ldquo;<strong>B&ecirc;n Cung Cấp Dịch Vụ&rdquo;&nbsp;</strong>hoặc&nbsp;<strong>&ldquo;VNPT</strong>&rdquo; l&agrave; TẬP ĐO&Agrave;N BƯU CH&Iacute;NH VIỄN TH&Ocirc;NG VIỆT NAM, địa điểm :T&ograve;a nh&agrave; VNPT, số 57 Huỳnh Th&uacute;c Kh&aacute;ng, P. L&aacute;ng Hạ, Q. Đống Đa, TP. H&agrave; Nội,Website:&nbsp;<a href="https://vnpt.com.vn/">https://vnpt.com.vn</a>, Email:&nbsp;<a href="mailto:vanphong@vnpt.vn">vanphong@vnpt.vn</a></p>
<p>1.6.&nbsp;&nbsp;&nbsp;&ldquo;<strong>Ph&aacute;p Luật Việt Nam</strong>&rdquo; l&agrave; bất kỳ hiệp ước, quy chế, bộ luật/luật, lệnh, nghị quyết, ph&aacute;p lệnh, nghị định, chỉ thị, quyết định, th&ocirc;ng tư, quy định, c&ocirc;ng văn hoặc bất kỳ diễn giải n&agrave;o đối với c&aacute;c văn bản quy phạm ph&aacute;p luật vừa n&ecirc;u được ban h&agrave;nh, ph&aacute;t h&agrave;nh hoặc c&ocirc;ng bố bởi bất kỳ Cơ quan Chức năng n&agrave;o của Việt Nam.</p>
<ul>
<li><strong>Phạm vi cung cấp v&agrave; sử dụng dịch vụ</strong></li>
</ul>
<p>VNPT cung cấp cho Kh&aacute;ch H&agrave;ng dịch vụ AICAM theo c&aacute;c điều khoản v&agrave; điều kiện quy định tại Điều Khoản Sử Dụng Dịch Vụ n&agrave;y.</p>
<ul>
<li><strong>Quyền v&agrave; nghĩa vụ của Kh&aacute;ch H&agrave;ng</strong></li>
</ul>
<p>3.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Quyền của Kh&aacute;ch H&agrave;ng:</p>
<ul>
<li>Được sử dụng Dịch Vụ theo đ&uacute;ng quy định tại Điều Khoản Sử Dụng Dịch Vụ, Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu của Kh&aacute;ch H&agrave;ng v&agrave; Ph&aacute;p Luật Việt Nam.</li>
<li>Y&ecirc;u cầu VNPT cung cấp th&ocirc;ng tin li&ecirc;n quan đến Dịch Vụ (T&agrave;i liệu, th&ocirc;ng số kỹ thuật, chỉ ti&ecirc;u kỹ thuật&hellip;) v&agrave; dịch vụ gi&aacute; trị gia tăng k&egrave;m theo (nếu c&oacute;).</li>
<li>Y&ecirc;u cầu VNPTthực hiện cấu h&igrave;nh, c&agrave;i đặt th&ocirc;ng số, vận h&agrave;nh chạy thử v&agrave; kiểm tra c&aacute;c th&ocirc;ng số kỹ thuật bảo đảm hệ thống hoạt động ổn định, cung cấp t&agrave;i liệu chi tiết hướng dẫn vận h&agrave;nh bảo dưỡng cho dịch vụ.</li>
<li>Y&ecirc;u cầu VNPT thực hiện hướng dẫn vận h&agrave;nh v&agrave; chuyển giao kỹ thuật vận h&agrave;nh dịch vụ khi Hợp đồng giữa 2 b&ecirc;n k&yacute; kết c&oacute; hiệu lực.</li>
<li>Kiểm tra v&agrave; x&aacute;c nhận chất lượng dịch vụ do VNPT cung cấp.</li>
<li>Được quyền y&ecirc;u cầu VNPT bảo mật c&aacute;c th&ocirc;ng tin m&agrave; Kh&aacute;ch H&agrave;ng đ&atilde; cung cấp cho&nbsp;VNPT theo quy định của Ph&aacute;p Luật Việt Nam.</li>
</ul>
<p>3.2.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Nghĩa vụ của Kh&aacute;ch H&agrave;ng:</p>
<ul>
<li>Tu&acirc;n thủ nội dung v&agrave; c&aacute;c điều kiện chung trong Hợp đồng v&agrave; Phụ lục hợp đồng(nếu c&oacute;) được k&yacute; kết giữa Kh&aacute;ch h&agrave;ng v&agrave; Nh&agrave; cung cấp dịch vụ AI CAM.</li>
<li>Cung cấp đầy đủ, ch&iacute;nh x&aacute;c v&agrave; kịp thời to&agrave;n bộ c&aacute;c th&ocirc;ng tin, thiết bị theo y&ecirc;u cầu củaVNPT để hỗ trợ c&agrave;i đặt dịch vụ l&ecirc;n hệ thống.</li>
<li>Đảm bảo Kh&aacute;ch H&agrave;ng c&oacute; đầy đủ tư c&aacute;ch, thẩm quyền sử dụng Dịch Vụ v&agrave; thực hiện c&aacute;c quyền v&agrave; nghĩa vụ quy định tại Điều Khoản Sử Dụng Dịch Vụ n&agrave;y.</li>
<li>Kh&ocirc;ng được chuyển giao quyền v&agrave; nghĩa vụ theo Điều Khoản Sử Dụng Dịch Vụ n&agrave;y cho b&ecirc;n thứ ba trước khi được sự đồng &yacute; của VNPT. Kh&ocirc;ng cho ph&eacute;p bất kỳ c&aacute; nh&acirc;n, tổ chức kh&aacute;c sử dụng Dịch Vụ.</li>
<li>Kh&aacute;ch h&agrave;ng phải thực hiện quyền t&aacute;c giả đối với tất cả c&aacute;c bản vẽ, t&agrave;i liệu v&agrave; hồ sơ chứa đựng c&aacute;c th&ocirc;ng tin v&agrave; dữ liệu m&agrave; VNPT đ&atilde; chuyển cho Kh&aacute;ch h&agrave;ng vẫn thuộc về VNPT.</li>
<li>Kh&aacute;ch h&agrave;ng phải bảo mật bất kỳ t&agrave;i liệu, dữ liệu hoặc th&ocirc;ng tin n&agrave;o kh&aacute;c li&ecirc;n quan đến dịch vụ, kh&ocirc;ng được cung cấp hoặc tiết lộ bất cứ t&agrave;i liệu, dữ liệu hoặc th&ocirc;ng tin đ&oacute; ra b&ecirc;n ngo&agrave;i m&agrave; kh&ocirc;ng c&oacute; sự đồng &yacute; của VNPT cho d&ugrave; c&aacute;c th&ocirc;ng tin dữ liệu đ&atilde; được cung cấp trước đ&oacute;.</li>
<li>Khi c&oacute; sự cố Dịch Vụ, Kh&aacute;ch H&agrave;ng phải th&ocirc;ng b&aacute;o cho đầu mối li&ecirc;n hệ của VNPT để c&ugrave;ng phối hợp xử l&yacute;.</li>
<li><strong>Quyền v&agrave; nghĩa vụ của VNPT</strong></li>
</ul>
<p>4.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Quyền của VNPT:</p>
<ul>
<li>Y&ecirc;u cầu Kh&aacute;ch H&agrave;ng cung cấp th&ocirc;ng tin cần thiết li&ecirc;n quan đến việc cung cấp Dịch Vụ.</li>
<li>Gi&aacute;m s&aacute;t việc sử dụng Dịch Vụ của Kh&aacute;ch H&agrave;ng theo quy định của Ph&aacute;p Luật Việt Nam.</li>
<li>Được loại trừ tr&aacute;ch nhiệm với Kh&aacute;ch H&agrave;ng v&agrave; b&ecirc;n thứ ba trong trường hợp Kh&aacute;ch H&agrave;ng bị lộ/mất mật khẩu T&agrave;i Khoản dịch vụAICAM hoặc mất/thất lạc thiết bị di động dẫn đến người kh&ocirc;ng c&oacute; thẩm quyền tự &yacute; sử dụng T&agrave;i Khoản dịch vụAICAM hoặc hệ thống, mạng m&aacute;y t&iacute;nh, mạng viễn th&ocirc;ng v&agrave; c&aacute;c phương tiện điện tử bị x&acirc;m nhập tr&aacute;i ph&eacute;p bởi b&ecirc;n thứ ba mặc d&ugrave; VNPT đ&atilde; thực hiện đầy đủ c&aacute;c biện ph&aacute;p để bảo vệ hệ thống.</li>
<li>Kh&ocirc;ng chịu tr&aacute;ch nhiệm về thiệt hại của Kh&aacute;ch H&agrave;ng, c&aacute;c khiếu nại, khởi kiện Kh&aacute;ch H&agrave;ng từ c&aacute;c b&ecirc;n kh&aacute;c nếu kh&ocirc;ng xuất ph&aacute;t từ lỗi trực tiếp của VNPT.</li>
<li>Kh&ocirc;ng chịu tr&aacute;ch nhiệm về nội dung, t&iacute;nh ch&iacute;nh x&aacute;c, t&iacute;nh hợp l&yacute; v&agrave; t&iacute;nh kịp thời đối với c&aacute;c th&ocirc;ng tin do Kh&aacute;ch H&agrave;ng cung cấp cho việc sử dụng Dịch Vụ của VNPT.</li>
</ul>
<p>4.2.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Nghĩa vụ của VNPT:</p>
<ul>
<li>Đảm bảo chất lượng Dịch Vụ theo đ&uacute;ng chất lượng đ&atilde; c&ocirc;ng bố.</li>
<li>Trong khả năng của m&igrave;nh, tu&acirc;n thủ nghi&ecirc;m ngặt c&aacute;c quy định về xử l&yacute; dữ liệu Kh&aacute;ch H&agrave;ng theo quy định của Điều Khoản Sử Dụng Dịch Vụ n&agrave;y, theo Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu của Kh&aacute;ch H&agrave;ng tại từng thời điểm v&agrave; theo quy định của Ph&aacute;p Luật Việt Nam.</li>
<li>Hướng dẫn Kh&aacute;ch H&agrave;ng sử dụng Dịch Vụ, hỗ trợ v&agrave; phối hợp triển khai Dịch Vụ.</li>
<li>Phối hợp với Kh&aacute;ch H&agrave;ng trong qu&aacute; tr&igrave;nh vận h&agrave;nh, khai th&aacute;c, bảo dưỡng v&agrave; xử l&yacute; sự cố trong hệ thống.</li>
<li>Ngay khi nhận được th&ocirc;ng b&aacute;o sự cố từ Kh&aacute;ch H&agrave;ng, VNPT t&igrave;m hiểu, x&aacute;c định nguy&ecirc;n nh&acirc;n v&agrave; thời gian xảy ra sự cố để khắc phục với thời gian sớm nhất.</li>
<li>Th&ocirc;ng b&aacute;o ngay cho Kh&aacute;ch H&agrave;ng trong trường hợp bất khả kh&aacute;ng của Dịch vụ (ngừng dịch vụ do Nh&agrave; Nước quy định, thi&ecirc;n tai,chiến tranh&hellip; ) . Trường hợp n&agrave;y, VNPT sẽ được loại trừ to&agrave;n bộ tr&aacute;ch nhiệm bồi thường thiệt hại v&agrave;/hoặc phạt vi phạm hợp đồng v&igrave; việc ngừng cung cấp Dịch Vụ kh&ocirc;ng phải do lỗi của VNPT.</li>
<li>Giải quyết khiếu nại của Kh&aacute;ch H&agrave;ng theo quy định của VNPT, Tập đo&agrave;n Bưu ch&iacute;nh Viễn th&ocirc;ng Việt Nam, Bộ Th&ocirc;ng tin v&agrave; Truyền th&ocirc;ng v&agrave; tu&acirc;n thủ quy định của Ph&aacute;p Luật Việt Nam.</li>
<li><strong>Chấm dứt Dịch Vụ trước thời hạn</strong></li>
</ul>
<p>Việc cung cấp&nbsp;Dịch Vụ chấm dứt trước thời hạn trong những trường hợp sau:</p>
<ul>
<li>C&aacute;c b&ecirc;n thỏa thuận chấm dứt Dịch Vụ trước thời hạn.</li>
<li>Khi c&oacute; y&ecirc;u cầu của Kh&aacute;ch H&agrave;ng hoặc cơ quan nh&agrave; nước c&oacute; thẩm quyền ngừng cho ph&eacute;p cung cấp Dịch Vụ.</li>
<li>Do Kh&aacute;ch H&agrave;ng c&oacute; h&agrave;nh vi vi phạm ph&aacute;p luật, hoặc vi phạm Điều Khoản Sử Dụng Dịch vụ hoặc kh&ocirc;ng thanh to&aacute;n chi ph&iacute; Dịch Vụ.</li>
<li><strong>Khiếu nại v&agrave; giải quyết tranh chấp</strong></li>
</ul>
<p>6.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Kh&aacute;ch H&agrave;ng c&oacute; quyền khiếu nại VNPT về chất lượng Dịch Vụ hoặc c&aacute;c nội dung kh&aacute;c theo quy định tại Ch&iacute;nh s&aacute;ch bảo vệ dữ liệu c&aacute; nh&acirc;n của Kh&aacute;ch H&agrave;ng. VNPT c&oacute; tr&aacute;ch nhiệm giải quyết khiếu nại của Kh&aacute;ch H&agrave;ng theo quy định của VNPT, Tập đo&agrave;n Bưu Ch&iacute;nh Viễn th&ocirc;ng Việt Nam, Bộ Th&ocirc;ng tin v&agrave; Truyền th&ocirc;ng v&agrave; tu&acirc;n thủ quy định của Ph&aacute;p Luật Việt nam.</p>
<p>6.2.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Điều Khoản Sử Dụng Dịch Vụ n&agrave;y được giải th&iacute;ch, hướng dẫn v&agrave; điều chỉnh bởi Ph&aacute;p Luật Việt Nam. Mọi tranh chấp ph&aacute;t sinh từ Điều Khoản Sử Dụng Dịch Vụ n&agrave;y được ưu ti&ecirc;n giải quyết th&ocirc;ng qua thương lượng, ho&agrave; giải. Trong trường hợp c&aacute;c b&ecirc;n kh&ocirc;ng thể thương lượng, h&ograve;a giải trong v&ograve;ng 30 ng&agrave;y kể từ ng&agrave;y tranh chấp ph&aacute;t sinh th&igrave; tranh chấp sẽ được giải quyết tại To&agrave; &aacute;n nh&acirc;n d&acirc;n c&oacute; thẩm quyền nơi VNPT đặt trụ sở ch&iacute;nh. Ph&aacute;n quyết của To&agrave; &aacute;n l&agrave; cuối c&ugrave;ng v&agrave; c&aacute;c b&ecirc;n phải c&oacute; nghĩa vụ thi h&agrave;nh. Mọi chi ph&iacute; ph&aacute;t sinh b&ecirc;n thua kiện chịu.</p>
<ul>
<li><strong>Th&ocirc;ng b&aacute;o</strong></li>
</ul>
<p>7.1.&nbsp;&nbsp;&nbsp;&nbsp;VNPT c&oacute; tr&aacute;ch nhiệm th&ocirc;ng b&aacute;o cho Kh&aacute;ch H&agrave;ng về đầu mối c&oacute; thẩm quyền li&ecirc;n hệ c&ocirc;ng việc li&ecirc;n quan đến Điều Khoản Sử Dụng Dịch Vụ.</p>
<p>7.2.&nbsp;&nbsp;&nbsp;&nbsp;Mọi th&ocirc;ng b&aacute;o, y&ecirc;u cầu, đề nghị hoặc h&igrave;nh thức truyền đạt th&ocirc;ng tin kh&aacute;c của một b&ecirc;n li&ecirc;n quan đến Điều Khoản Sử Dụng Dịch Vụ chỉ c&oacute; gi&aacute; trị ph&aacute;p l&yacute; với b&ecirc;n c&ograve;n lại khi thể hiện bằng văn bản v&agrave; chuyển cho b&ecirc;n c&ograve;n lại theo một trong c&aacute;c h&igrave;nh thức: văn bản trao tay/thư bảo đảm (văn bản giấy), fax hoặc h&igrave;nh thức điện tử kh&aacute;c (email/zalo/viber/skype/&hellip;) của người c&oacute; thẩm quyền. B&ecirc;n th&ocirc;ng b&aacute;o theo h&igrave;nh thức điện tử phải cung cấp văn bản giấy cho B&ecirc;n nhận th&ocirc;ng b&aacute;o ngay sau đ&oacute; để x&aacute;c thực th&ocirc;ng tin.</p>
<p>7.3.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Trường hợp c&aacute;c b&ecirc;n gửi nhiều th&ocirc;ng b&aacute;o, th&ocirc;ng b&aacute;o cuối c&ugrave;ng theo thời gian sẽ được &aacute;p dụng. Nếu th&ocirc;ng b&aacute;o nhận được c&ugrave;ng thời gian sẽ &aacute;p dụng theo thứ tự ưu ti&ecirc;n: h&igrave;nh thức điện tử, fax, văn bản trao tay/thư bảo đảm.</p>
<p>7.4.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mỗi b&ecirc;n sẽ th&ocirc;ng b&aacute;o cho b&ecirc;n kia về bất kỳ thay đổi n&agrave;o đối với đầu mối li&ecirc;n hệ, địa chỉ, số điện thoại, email, h&igrave;nh thức li&ecirc;n hệ điện tử kh&aacute;c của m&igrave;nh. VNPT được loại trừ mọi tr&aacute;ch nhiệm trong trường hợp kh&ocirc;ng thể th&ocirc;ng b&aacute;o, li&ecirc;n lạc với Kh&aacute;ch H&agrave;ng.</p>
<ul>
<li><strong>Trường hợp Bất khả kh&aacute;ng</strong></li>
</ul>
<p>8.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sự kiện bất khả kh&aacute;ng l&agrave; sự kiện xảy ra một c&aacute;ch kh&aacute;ch quan kh&ocirc;ng thể lường trước được v&agrave; kh&ocirc;ng thể khắc phục được mặc d&ugrave; đ&atilde; &aacute;p dụng mọi biện ph&aacute;p cần thiết v&agrave; khả năng cho ph&eacute;p, bao gồm nhưng kh&ocirc;ng giới hạn c&aacute;c sự kiện sau: chiến tranh, bạo loạn, đ&igrave;nh c&ocirc;ng, hỏa hoạn, b&atilde;o, lũ lụt, động đất, s&oacute;ng thần, dịch bệnh, c&aacute;ch ly kiểm dịch, sự thay đổi trong ch&iacute;nh s&aacute;ch, ph&aacute;p luật v&agrave;/hoặc y&ecirc;u cầu của cơ quan nh&agrave; nước c&oacute; thẩm quyền dẫn đến việc một b&ecirc;n hoặc c&aacute;c b&ecirc;n kh&ocirc;ng thực hiện được đầy đủ c&aacute;c quyền v&agrave; nghĩa vụ quy định tại Điều Khoản Sử Dụng Dịch Vụ n&agrave;y.&nbsp;</p>
<p>8.2.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Một b&ecirc;n kh&ocirc;ng thực hiện đ&uacute;ng nghĩa vụ do sự kiện bất khả kh&aacute;ng sẽ được loại trừ tr&aacute;ch nhiệm d&acirc;n sự v&agrave; kh&ocirc;ng phải l&agrave; cơ sở để b&ecirc;n c&ograve;n lại chấm dứt Điều khoản sử dụng dịch vụ n&agrave;y hoặc &aacute;p dụng chế t&agrave;i phạt vi phạm, bồi thường thiệt hại. Tuy nhi&ecirc;n b&ecirc;n bị ảnh hưởng bởi sự kiện bất khả kh&aacute;ng c&oacute; nghĩa vụ phải:</p>
<ul>
<li>Tiến h&agrave;nh c&aacute;c biện ph&aacute;p ngăn ngừa hợp l&yacute; v&agrave; c&aacute;c biện ph&aacute;p thay thế cần thiết để hạn chế tối đa ảnh hưởng của sự kiện bất khả kh&aacute;ng g&acirc;y ra.</li>
<li>Th&ocirc;ng b&aacute;o cho ph&iacute;a b&ecirc;n c&ograve;n lại về sự kiện bất khả kh&aacute;ng ngay sau khi xảy ra sự kiện bất khả kh&aacute;ng. T&ugrave;y từng trường hợp cụ thể, thu thập chứng cứ v&agrave;/hoặc giấy x&aacute;c nhận/th&ocirc;ng b&aacute;o của cơ quan, tổ chức c&oacute; thẩm quyền tại nơi xảy ra sự kiện bất khả kh&aacute;ng để cung cấp cho b&ecirc;n c&ograve;n lại.</li>
<li>Thực hiện c&aacute;c nghĩa vụ kh&ocirc;ng bị ảnh hưởng bởi sự kiện bất khả kh&aacute;ng.</li>
<li>Tiếp tục thực hiện c&aacute;c nghĩa vụ bị tạm ngừng ảnh hưởng bởi sự kiện bất khả kh&aacute;ng ngay sau khi t&aacute;c động của sự kiện bất khả kh&aacute;ng chấm dứt.</li>
</ul>
<p>8.3.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;C&aacute;c b&ecirc;n c&oacute; thể thoả thuận k&eacute;o d&agrave;i thời gian cung cấp Dịch vụ, nếu việc thực hiện Điều Khoản Sử Dụng Dịch Vụ n&agrave;y bị chậm trễ do sự kiện bất khả kh&aacute;ng. Nếu sự kiện bất khả kh&aacute;ng k&eacute;o d&agrave;i hoặc g&acirc;y hậu quả nghi&ecirc;m trọng dẫn đến việc tiếp tục thực hiện Điều Khoản Sử Dụng Dịch Vụ n&agrave;y sẽ kh&ocirc;ng c&oacute; lợi cho c&aacute;c b&ecirc;n th&igrave; c&aacute;c b&ecirc;n c&oacute; thể thỏa thuận chấm dứt việc thực hiện Điều Khoản Sử Dụng Dịch Vụ n&agrave;y.</p>
<ul>
<li><strong>Điều khoản chung</strong></li>
</ul>
<p>9.1.&nbsp;&nbsp;&nbsp;Điều Khoản Sử Dụng Dịch Vụ n&agrave;y được đăng tải tr&ecirc;n dịch vụ&nbsp;AICAM.</p>
<p>9.2.&nbsp;&nbsp;Tại từng thời điểm, tuy theo y&ecirc;u cầu của hoạt động sản xuất kinh doanh, VNPT c&oacute; thể sửa đổi, bổ sung, thay thế Điều Khoản Sử Dụng Dịch Vụ n&agrave;y v&agrave; thực hiện cập nhập Điều Khoản Sử Dụng Dịch Vụ mới tr&ecirc;n&nbsp;Ứng dụng&nbsp;AICAM.</p>
<p>9.3.&nbsp;&nbsp;&nbsp;VNPT v&agrave; Kh&aacute;ch H&agrave;ng cam kết tu&acirc;n thủ đầy đủ Điều Khoản Sử Dụng Dịch Vụ n&agrave;y v&agrave; những sửa đổi/bổ sung (nếu c&oacute;) tại từng thời điểm trong qu&aacute; tr&igrave;nh cung cấp v&agrave; sử dụng dịch vụ.</p>
<p>&nbsp;</p>
`
  dieukhoanFileURL = `https://cntt.vnpt.vn/secure/attachment/2897802/Ph%C3%A1t_h%C3%A0nh_ch%C3%ADnh_s%C3%A1ch_b%E1%BA%A3o_v%E1%BB%87_d%E1%BB%AF_li%E1%BB%87u_c%C3%A1_nh%C3%A2n.pdf`

  // downloadDieuKhoan() {
  //   axios({
  //     url: this.dieukhoanFileURL,
  //     method: 'GET',
  //     responseType: 'blob'
  //   })
  //     .then((response) => {
  //       const url = window.URL
  //         .createObjectURL(response.data);
  //       const link = document.createElement('a');
  //       console.log(url)
  //       link.href = url;
  //       link.setAttribute('download', 'dieukhoan.pdf');
  //       document.body.appendChild(link);
  //       link.click();
  //       document.body.removeChild(link);
  //     })
  // }

}
