package com.rays.ctl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rays.common.BaseCtl;
import com.rays.common.ORSResponse;
import com.rays.common.UserContext;
import com.rays.dto.FacultyDTO;

import com.rays.form.FacultyForm;

import com.rays.service.FacultyServiceImpl;


import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping(value = "/Faculty")
public class FacultyCtl extends BaseCtl<FacultyForm, FacultyDTO, FacultyServiceImpl> {

	@Autowired
	private FacultyServiceImpl service;

	@PostMapping("/add")
	public ORSResponse add(UserContext userContext, @RequestBody FacultyForm form) {
		ORSResponse res = new ORSResponse();
		FacultyDTO dto = (FacultyDTO) form.getDto();
		service.add(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
	
	@PostMapping("/update")
	public ORSResponse update(UserContext userContext, @RequestBody FacultyForm form) {
		ORSResponse res = new ORSResponse();
		FacultyDTO dto = (FacultyDTO) form.getDto();
		service.update(dto, userContext);
		res.setSuccess(true);
		res.addData(dto);
		return res;
		
	}
}