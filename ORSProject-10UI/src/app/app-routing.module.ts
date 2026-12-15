
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Form Components
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { RoleComponent } from './role/role.component';
import { UserComponent } from './user/user.component';
import { CollegeComponent } from './college/college.component';
import { StudentComponent } from './student/student.component';
import { MarksheetComponent } from './marksheet/marksheet.component';
import { CourseComponent } from './course/course.component';
import { SubjectComponent } from './subject/subject.component';
import { TimetableComponent } from './timetable/timetable.component';
import { FacultyComponent } from './faculty/faculty.component';

// List Components
import { UserListComponent } from './user/user-list.component';
import { RolelistComponent } from './role/role-list.component';
import { CollegelistComponent } from './college/college-list.component';
import { CourselistComponent } from './course/course-list.component';
import { FacultylistComponent } from './faculty/faculty-list.component';
import { SubjectlistComponent } from './subject/subject-list.component';
import { StudentlistComponent } from './student/student-list.component';
import { MarksheetlistComponent } from './marksheet/marksheet-list.component';
import { TimetablelistComponent } from './timetable/timetable-list.component';

const routes: Routes = [

  // Form Routes
    { path: '', component: DashboardComponent },
  { path: 'welcome', component: DashboardComponent },
   { path: 'login', component: LoginComponent },
  { path: 'role', component: RoleComponent },
  { path: 'user', component: UserComponent },
  { path: 'college', component: CollegeComponent },
  { path: 'student', component: StudentComponent },
  { path: 'marksheet', component: MarksheetComponent },
  { path: 'course', component: CourseComponent },
  { path: 'subject', component: SubjectComponent },
  { path: 'timetable', component: TimetableComponent },
  { path: 'faculty', component: FacultyComponent },

  // List Routes
 { path: 'userlist', component: UserListComponent },
  { path: 'rolelist', component: RolelistComponent },
  { path: 'collegelist', component: CollegelistComponent },
  { path: 'courselist', component: CourselistComponent },
  { path: 'facultylist', component: FacultylistComponent },
  { path: 'subjectlist', component: SubjectlistComponent },
  { path: 'marksheetlist', component: MarksheetlistComponent },
  { path: 'studentlist', component: StudentlistComponent },
  { path: 'timetablelist', component: TimetablelistComponent },

  // Default Route
  { path: '', redirectTo: 'role', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
