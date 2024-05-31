import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { convertImageFileToBase64 } from 'app/helpers';
import { uniqueId } from 'lodash';
import { ApiService } from 'app/services/api.service';

interface IFileUploaded {
  id: string;
  file: File;
  base64: string;
  fileName: string;
  fileSize: number;
}

@Component({
  selector: 'app-image-import-tab',
  templateUrl: './image-import-tab.component.html',
  styleUrls: ['./image-import-tab.component.css'],
})
export class ImageImportTabComponent implements OnInit {
  imageUploadedList: IFileUploaded[];
  isDraggingImage: boolean;

  constructor(private toastr: ToastrService,private api: ApiService) {
    this.imageUploadedList = [];
    this.isDraggingImage = false;
  }

  ngOnInit(): void {}

  handleDragOver(event: any) {
    event.stopPropagation();
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    this.isDraggingImage = true;
  }

  handleSelectedFile(event: any, from: 'input' | 'drag') {
    event.stopPropagation();
    event.preventDefault();

    const files =
      from === 'drag' ? event.dataTransfer.files : event.target.files;

    if (files.length) {
      Array.from(files).forEach(async (file: File) => {
        try {
          const base64 = await convertImageFileToBase64(file);

          this.imageUploadedList.push({
            id: uniqueId(),
            file,
            base64,
            fileName: file.name,
            fileSize: file.size,
          });
          this.api.registerFace(file.name.split('.')[0],base64);
        } catch (error) {
          this.toastr.error(error);
        }
      });
    }
  }

  handleRemoveImage(image) {
    const confirm = window.confirm('Bạn có muốn xóa tệp đang chọn không?');
    if (confirm) {
      this.imageUploadedList = [
        ...this.imageUploadedList.filter((image) => image !== image),
      ];
    }
    console.log(image)
    let ts = Date.now();

    let date_ob = new Date(ts);
    let date = date_ob.getDate();
    let month = date_ob.getMonth() + 1;
    let year = date_ob.getFullYear();

    const namePath = year + ('0' + month).slice(-2) + ('0' + date).slice(-2)
    this.api.removeFace(namePath + '/' + image.fileName);

  }
}
