package com.rays.ctl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rays.common.BaseCtl;
import com.rays.common.ORSResponse;
import com.rays.common.UserContext;
import com.rays.dto.StudentDTO;
import com.rays.dto.SubjectDTO;
import com.rays.form.StudentForm;
import com.rays.form.SubjectForm;
import com.rays.service.CollegeServiceImpl;
import com.rays.service.RoleServiceImpl;
import com.rays.service.StudentServiceImpl;
import com.rays.service.SubjectServiceImpl;

import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping(value = "/Subject")
public class SubjectCtl extends BaseCtl<SubjectForm, SubjectDTO, SubjectServiceImpl> {

	@Autowired
	private SubjectServiceImpl service;

	@PostMapping("/add")
	public ORSResponse add(UserContext userContext, @RequestBody SubjectForm form) {
		ORSResponse res = new ORSResponse();
		SubjectDTO dto = (SubjectDTO) form.getDto();
		service.add(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
	
	@PostMapping("/update")
	public ORSResponse update(UserContext userContext, @RequestBody SubjectForm form) {
		ORSResponse res = new ORSResponse();
		SubjectDTO dto = (SubjectDTO) form.getDto();
		service.update(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
}