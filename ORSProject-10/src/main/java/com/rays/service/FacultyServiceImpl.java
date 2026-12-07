package com.rays.service;

import org.springframework.stereotype.Service;

import com.rays.common.BaseServiceImpl;
import com.rays.common.UserContext;
import com.rays.dao.CourseDAOInt;
import com.rays.dao.FacultyDAOInt;
import com.rays.dao.MarksheetDAOInt;
import com.rays.dao.StudentDAOInt;
import com.rays.dto.CourseDTO;
import com.rays.dto.FacultyDTO;
import com.rays.dto.MarksheetDTO;
import com.rays.dto.StudentDTO;

@Service
public class FacultyServiceImpl extends BaseServiceImpl<FacultyDTO, FacultyDAOInt> implements FacultyServiceInt {

	@Override
	public long add(FacultyDTO dto, UserContext userContext) {
	    return super.add(dto, userContext);
	}
	@Override
	public void update(FacultyDTO dto, UserContext userContext) {
		// TODO Auto-generated method stub
		
	}

	

}