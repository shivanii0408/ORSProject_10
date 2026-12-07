package com.rays.service;

import com.rays.common.BaseServiceInt;
import com.rays.common.UserContext;
import com.rays.dto.RoleDTO;
import com.rays.dto.TimeTableDTO;
import com.rays.dto.UserDTO;

public interface TimeTableServiceInt extends BaseServiceInt<TimeTableDTO>{
	
	 public long add(TimeTableDTO dto, UserContext userContext);

	    public void update(TimeTableDTO dto, UserContext userContext);


}