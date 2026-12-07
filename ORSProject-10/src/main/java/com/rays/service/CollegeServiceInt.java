package com.rays.service;

import com.rays.common.UserContext;
import com.rays.dto.CollegeDTO;


public interface CollegeServiceInt {

    public long add(CollegeDTO dto, UserContext userContext);

    public void update(CollegeDTO dto, UserContext userContext);

}