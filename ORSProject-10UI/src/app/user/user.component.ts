
import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  form: any = {
    data: {},
    Message: ''
  };

  constructor(private httpService: HttpserviceService) {
  }

  save() {

    console.log(this.form.data);

    this.httpService.post(
      'http://localhost:8080/User/save',
      this.form.data,
      (res: any) => {

        console.log(res);

        if (res.success == true) {
          this.form.Message = "User added successfully..!!";
          this.form.data = {};
        } else {
          this.form.Message = "User not added";
        }

      }
    );
  }

  getRoleName() {

    let roleId = this.form.data.roleId;

    if (roleId != null && roleId != '') {

      this.httpService.get(
        'http://localhost:8080/Role/get/' + roleId,
        (res: any) => {

          console.log(res);

          if (res.success == true) {
            this.form.data.roleName = res.result.data.name;
          } else {
            this.form.data.roleName = '';
          }

        }
      );

    }
  }

}
