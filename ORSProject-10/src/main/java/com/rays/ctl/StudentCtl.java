package com.rays.ctl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rays.common.BaseCtl;
import com.rays.common.ORSResponse;
import com.rays.common.UserContext;
import com.rays.dto.StudentDTO;
import com.rays.form.StudentForm;
import com.rays.service.CollegeServiceImpl;
import com.rays.service.RoleServiceImpl;
import com.rays.service.StudentServiceImpl;

import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping(value = "/Student")
public class StudentCtl extends BaseCtl<StudentForm, StudentDTO, StudentServiceImpl> {

	@Autowired
	private StudentServiceImpl service;

	@PostMapping("/add")
	public ORSResponse add(UserContext userContext, @RequestBody StudentForm form) {
		ORSResponse res = new ORSResponse();
		StudentDTO dto = (StudentDTO) form.getDto();
		service.add(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
	
	@PostMapping("/update")
	public ORSResponse update(UserContext userContext, @RequestBody StudentForm form) {
		ORSResponse res = new ORSResponse();
		StudentDTO dto = (StudentDTO) form.getDto();
		service.update(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
}