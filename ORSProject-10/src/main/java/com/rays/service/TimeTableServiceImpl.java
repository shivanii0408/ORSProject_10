package com.rays.service;

import org.springframework.stereotype.Service;

import com.rays.common.BaseServiceImpl;
import com.rays.common.UserContext;
import com.rays.dao.MarksheetDAOInt;
import com.rays.dao.StudentDAOInt;
import com.rays.dao.TimeTableDAOInt;
import com.rays.dto.MarksheetDTO;
import com.rays.dto.StudentDTO;
import com.rays.dto.TimeTableDTO;

@Service
public class TimeTableServiceImpl extends BaseServiceImpl<TimeTableDTO, TimeTableDAOInt> implements TimeTableServiceInt {

	@Override
	public long add(TimeTableDTO dto, UserContext userContext) {
		// TODO Auto-generated method stub
		return 0;
	}

	@Override
	public void update(TimeTableDTO dto, UserContext userContext) {
		// TODO Auto-generated method stub
		
	}

	

}