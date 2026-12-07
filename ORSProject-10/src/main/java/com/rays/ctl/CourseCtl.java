package com.rays.ctl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rays.common.BaseCtl;
import com.rays.common.ORSResponse;
import com.rays.common.UserContext;
import com.rays.dto.CourseDTO;
import com.rays.form.CourseForm;
import com.rays.service.CourseServiceImpl;

import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping(value = "/Course")
public class CourseCtl extends BaseCtl<CourseForm, CourseDTO, CourseServiceImpl> {

	@Autowired
	private CourseServiceImpl service;

	@PostMapping("/add")
	public ORSResponse add(UserContext userContext, @RequestBody CourseForm form) {
		ORSResponse res = new ORSResponse();
		CourseDTO dto = (CourseDTO) form.getDto();
		service.add(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
	
	@PostMapping("/update")
	public ORSResponse update(UserContext userContext, @RequestBody CourseForm form) {
		ORSResponse res = new ORSResponse();
		CourseDTO dto = (CourseDTO) form.getDto();
		service.update(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
}