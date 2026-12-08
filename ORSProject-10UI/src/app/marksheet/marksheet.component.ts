
import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-marksheet',
  templateUrl: './marksheet.component.html',
  styleUrls: ['./marksheet.component.css']
})
export class MarksheetComponent {

  form: any = {
    data: {},
    Message: ''
  };

  constructor(private httpService: HttpserviceService) {
  }

  save() {

    console.log(this.form.data);

    this.httpService.post(
      'http://localhost:8080/Marksheet/save',
      this.form.data,
      (res: any) => {

        console.log(res);

        if (res.success == true) {
          this.form.Message = "Marksheet added successfully..!!";
          this.form.data = {};
        } else {
          this.form.Message = "Marksheet not added";
        }

      }
    );
  }
}
