
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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
import { CollegeListComponent } from './college/college-list.component';
import { CourseListComponent } from './course/course-list.component';
import { FacultyListComponent } from './faculty/faculty-list.component';
import { SubjectListComponent } from './subject/subject-list.component';
import { StudentListComponent } from './student/student-list.component';
import { MarksheetListComponent } from './marksheet/marksheet-list.component';
import { TimetableListComponent } from './timetable/timetable-list.component';

const routes: Routes = [

  { path: 'role', component: RoleComponent },
  { path: 'user', component: UserComponent },
  { path: 'college', component: CollegeComponent },
  { path: 'student', component: StudentComponent },
  { path: 'marksheet', component: MarksheetComponent },
  { path: 'course', component: CourseComponent },
  { path: 'subject', component: SubjectComponent },
  { path: 'timetable', component: TimetableComponent },
  { path: 'faculty', component: FacultyComponent },

  { path: 'userlist', component: UserListComponent },
  { path: 'rolelist', component: RoleListComponent },
  { path: 'collegelist', component: CollegeListComponent },
  { path: 'courselist', component: CourseListComponent },
  { path: 'facultylist', component: FacultyListComponent },
  { path: 'subjectlist', component: SubjectListComponent },
  { path: 'marksheetlist', component: MarksheetListComponent },
  { path: 'studentlist', component: StudentListComponent },
  { path: 'timetablelist', component: TimetableListComponent },

  { path: '', redirectTo: 'role', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
